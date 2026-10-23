export class DatabaseService {
  private data = new Map();
  save(key: string, value: any) {
    this.data.set(key, value);
    console.log(`💾 Saved ${key}`);
    return value;
  }
  find(key: string) {
    return this.data.get(key);
  }
  findAll() {
    return Array.from(this.data.values());
  }
}
