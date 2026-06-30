interface Block {
	type: "text" | "code" | "idea"
	content: string
}

interface Entry {
	id: number
	user_id: number
	title: string
	created_at: string
	subtitle?: string
	blocks: Block[]
	tags?: string[]
}


export type { Block, Entry }