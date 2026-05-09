import difflib

faqs = {
    "what is artificial intelligence": "Artificial Intelligence is the simulation of human intelligence by machines.",
    "what is machine learning": "Machine Learning allows computers to learn from data.",
    "what is deep learning": "Deep Learning uses neural networks to solve complex problems.",
    "what is nlp": "NLP means Natural Language Processing. It helps computers understand human language.",
    "what is computer vision": "Computer Vision allows computers to understand images and videos.",
    "what is a chatbot": "A chatbot is a program that simulates conversation with users."
}

print("FAQ Chatbot")
print("Ask me about Artificial Intelligence.")
print("Type 'exit' to stop.\n")

while True:
    user_question = input("You: ").lower().strip()

    if user_question == "exit":
        print("Bot: Goodbye!")
        break

    questions = list(faqs.keys())
    match = difflib.get_close_matches(user_question, questions, n=1, cutoff=0.3)

    if match:
        print("Bot:", faqs[match[0]])
    else:
        print("Bot: Sorry, I could not find a matching answer.")