import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { isDatabaseConnected } from '../config/db.js';
import { DEFAULT_PROJECTS } from '../data/defaultProjects.js';
import { Project } from '../models/Project.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'projects.json');

async function readLocalStore() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);

    // Migrate legacy array format by preserving any user-added custom projects
    if (Array.isArray(parsed)) {
      const migrated = {
        seeded: true,
        items: [...parsed, ...DEFAULT_PROJECTS.map((p) => ({ ...p }))],
      };
      await writeLocalStore(migrated);
      return migrated;
    }

    if (parsed && Array.isArray(parsed.items)) {
      return parsed;
    }
  } catch {
    // Seed below on first run
  }

  const seededStore = {
    seeded: true,
    items: DEFAULT_PROJECTS.map((p) => ({ ...p })),
  };
  await writeLocalStore(seededStore);
  return seededStore;
}

async function writeLocalStore(store) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
}

async function ensureMongoSeeded() {
  const count = await Project.estimatedDocumentCount();
  if (count === 0) {
    await Project.insertMany(DEFAULT_PROJECTS.map((p) => ({ ...p })));
  }
}

export function getStorageMode() {
  return isDatabaseConnected() ? 'mongodb' : 'local_json';
}

export async function listProjects() {
  if (isDatabaseConnected()) {
    await ensureMongoSeeded();
    const docs = await Project.find().sort({ createdAt: -1 }).lean();
    return docs.map(({ _id, __v, ...rest }) => rest);
  }
  const store = await readLocalStore();
  return store.items;
}

export async function addProject(projectData) {
  if (isDatabaseConnected()) {
    await ensureMongoSeeded();
    const created = await Project.create(projectData);
    const obj = created.toObject();
    delete obj._id;
    delete obj.__v;
    return obj;
  }
  const store = await readLocalStore();
  const item = {
    ...projectData,
    createdAt: new Date().toISOString(),
  };
  store.items = [item, ...store.items];
  await writeLocalStore(store);
  return item;
}

export async function updateProjectById(id, updates) {
  if (isDatabaseConnected()) {
    await ensureMongoSeeded();
    const updated = await Project.findOneAndUpdate(
      { id },
      { $set: { ...updates, id } },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return null;
    const { _id, __v, ...rest } = updated;
    return rest;
  }
  const store = await readLocalStore();
  const index = store.items.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const updated = {
    ...store.items[index],
    ...updates,
    id,
    updatedAt: new Date().toISOString(),
  };
  store.items[index] = updated;
  await writeLocalStore(store);
  return updated;
}

export async function deleteProjectById(id) {
  if (isDatabaseConnected()) {
    await ensureMongoSeeded();
    const removed = await Project.findOneAndDelete({ id });
    return Boolean(removed);
  }
  const store = await readLocalStore();
  const next = store.items.filter((p) => p.id !== id);
  if (next.length === store.items.length) return false;
  store.items = next;
  await writeLocalStore(store);
  return true;
}

export async function resetProjectsToDefault() {
  if (isDatabaseConnected()) {
    await Project.deleteMany({});
    await Project.insertMany(DEFAULT_PROJECTS.map((p) => ({ ...p })));
    return listProjects();
  }
  const store = {
    seeded: true,
    items: DEFAULT_PROJECTS.map((p) => ({ ...p })),
  };
  await writeLocalStore(store);
  return store.items;
}
