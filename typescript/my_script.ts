// Ek InMemoryDB
// save ('user-1',{fname,lname})
// HashMap(key,Value)
//         string String

// 1{fname,lname,contact:{mobile},address:{street,pin,country}}

type UserID = string;

interface UserwithoutID {
  fname: string;
  lname?: string;
  email: string;
  contact: {
    mobile: string;
  };
  address: {
    street: number;
    pin: number;
    country: string;
  };
}
interface User {
  id: string;
  fname: string;
  lname?: string;
  email: string;
  contact: {
    mobile: string;
  };
  address: {
    street: number;
    pin: number;
    country: string;
  };
}
class InMemoryDB {
  private _db: Map<UserID, User>;

  constructor() {}

  public insertUser(data: User): UserID {
    if (this._db.has(data.id)) {
      throw new Error(`User with ID ${data.id} already exists`);
    }
    this._db.set(data.id, data);
    return data.id;
  }

  public updateUser(id: UserID, updateData: Omit<User, "id">) {
    if (!this._db.has(id)) throw new Error(`user with ID${id} does not exist`);
    this._db.set(id, { ...updateData, id });
    return true;
  }
  public getUserByID(id: UserID): User {
    if (!this._db.has(id)) throw new Error(`user with ID${id} does not exist`);
    return this._db.get(id)!;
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
