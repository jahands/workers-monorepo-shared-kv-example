import { MyService } from '@repo/service'

import type { Env } from './context'

export default {
	fetch: async (_request, env, _ctx) => {
		const service = new MyService(env.MY_KV)
		await service.example()
		return new Response('hello, world!')
	},
} satisfies ExportedHandler<Env>
