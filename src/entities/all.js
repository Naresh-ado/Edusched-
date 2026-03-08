/**
 * Entity Base Class
 * Provides localStorage-based CRUD operations for all entities.
 * Mirrors the platform API used by the original source code.
 */

let idCounter = Date.now();
function generateId() {
    return String(idCounter++);
}

class Entity {
    constructor(entityName) {
        this.entityName = entityName;
        this.storageKey = `edusched_${entityName}`;
    }

    _getAll() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    _saveAll(records) {
        localStorage.setItem(this.storageKey, JSON.stringify(records));
    }

    async list() {
        return this._getAll();
    }

    async filter(criteria = {}) {
        const all = this._getAll();
        return all.filter(record => {
            return Object.entries(criteria).every(([key, value]) => {
                if (value && typeof value === 'object' && value.$in) {
                    return value.$in.includes(record[key]);
                }
                return record[key] === value;
            });
        });
    }

    async create(data) {
        const all = this._getAll();
        const record = { id: generateId(), ...data, created_date: new Date().toISOString() };
        all.push(record);
        this._saveAll(all);
        return record;
    }

    async bulkCreate(records) {
        const all = this._getAll();
        const newRecords = records.map(r => ({
            id: generateId(),
            ...r,
            created_date: new Date().toISOString()
        }));
        this._saveAll([...all, ...newRecords]);
        return newRecords;
    }

    async update(id, data) {
        const all = this._getAll();
        const index = all.findIndex(r => r.id === id);
        if (index !== -1) {
            all[index] = { ...all[index], ...data };
            this._saveAll(all);
            return all[index];
        }
        return null;
    }

    async delete(id) {
        const all = this._getAll();
        this._saveAll(all.filter(r => r.id !== id));
    }

    schema() {
        return { type: 'object', properties: {} };
    }
}

// Create entity instances
export const Faculty = new Entity('Faculty');
export const Classroom = new Entity('Classroom');
export const Subject = new Entity('Subject');
export const Schedule = new Entity('Schedule');
export const Student = new Entity('Student');
export const Substitution = new Entity('Substitution');
