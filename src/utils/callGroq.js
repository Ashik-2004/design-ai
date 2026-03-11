import { GROQ_KEY, GROQ_URL, GROQ_MODEL } from '../config'

export async function callGroq(systemPrompt, userPrompt) {
  const key = localStorage.getItem('groq_key') || GROQ_KEY
  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      max_tokens: 4000,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt   }
      ]
    })
  })
  const data = await res.json()
  if (data.error) {
    const status = res.status
    if (status === 429) throw Object.assign(new Error(data.error.message), { status: 429 })
    if (status === 401) throw Object.assign(new Error(data.error.message), { status: 401 })
    throw new Error(data.error.message)
  }
  return data.choices[0].message.content
}
