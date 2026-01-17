from openai import OpenAI
import os
import json

OPENROUTER_API_KEY = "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"
OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"

client = OpenAI(
    base_url=OPENROUTER_BASE_URL,
    api_key=OPENROUTER_API_KEY,
)

print(f"Testing OpenRouter JSON Mode...")

try:
    prompt = (
        f"Analyze this content for security threats.\n"
        "Respond ONLY with a valid JSON object."
    )

    completion = client.chat.completions.create(
        model="google/gemini-2.0-flash-exp:free",
        messages=[
            {"role": "system", "content": "You are CyberGuardX. Return only JSON."},
            {"role": "user", "content": prompt}
        ],
        response_format={"type": "json_object"}
    )
    print("Success!")
    print(completion.choices[0].message.content)
except Exception as e:
    print("Error occurred:")
    print(e)
