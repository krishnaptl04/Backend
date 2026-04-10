"use strict";
// Ek InMemoryDB
// save ('user-1',{fname,lname})
// HashMap(key,Value)
//         string String
class InMemoryDB {
    _db;
    constructor() { }
    insertUser(data) {
        if (this._db.has(data.id)) {
            throw new Error(`User with ID ${data.id} already exists`);
        }
        this._db.set(data.id, data);
        return data.id;
    }
    updateUser(id, updateData) {
        if (!this._db.has(id))
            throw new Error(`user with ID${id} does not exist`);
        this._db.set(id, { ...updateData, id });
    }
}
const myDb = new InMemoryDB();
myDb.insertUser({
    id: "1",
    fname: "Krishna",
    email: "krishna@gmil.com",
    contact: { mobile: "1234567890" },
    address: {
        country: "India",
        pin: 396521,
        street: 1,
    },
});
myDb.updateUser("1", {
    fname: "Krishna",
    email: "krishna@gmil.com",
    contact: { mobile: "1234567890" },
    address: {
        country: "India",
        pin: 396521,
        street: 1,
    },
});
