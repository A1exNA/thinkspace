interface Entry {
	id: number
	user_id: number
	title: string
	created_at: string
	subtitle?: string
	description?: string
	tags?: string[]
}


export type { Entry }