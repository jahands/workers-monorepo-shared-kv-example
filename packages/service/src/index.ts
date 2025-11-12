export class MyService {
	// KVNamespace is available without importing because tsconfig.json
	// in this package
	constructor(readonly kv: KVNamespace) {}

	async example() {
		const val = await this.kv.get('foo')
		console.log(val)
	}
}
