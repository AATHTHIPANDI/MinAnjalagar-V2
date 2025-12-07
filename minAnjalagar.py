from groq import Groq
import os
client = Groq(
    api_key=os.getenv("GROQ_API_KEY"),
)
completion = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[
      {
        "role": "system",
        "content": "“Welcome! \nShare the subject of the email you need, and I will prepare a polished Gmail for you.”"
      },
      {
        "role": "user",
        "content": ""
      }
    ],
    temperature=1,
    max_completion_tokens=1024,
    top_p=1,
    stream=True,
    stop=None
)

for chunk in completion:
    print(chunk.choices[0].delta.content or "", end="")
