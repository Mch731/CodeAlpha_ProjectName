from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

faqs = {
    "what is artificial intelligence": "Artificial Intelligence is the simulation of human intelligence by machines.",
    "what is machine learning": "Machine Learning allows computers to learn from data.",
    "what is deep learning": "Deep Learning uses neural networks to solve complex problems.",
    "what is nlp": "NLP means Natural Language Processing. It helps computers understand human language.",
    "what is computer vision": "Computer Vision allows computers to understand images and videos.",
    "what is a chatbot": "A chatbot is a program that simulates conversation with users."
}

questions = list(faqs.keys())

vectorizer = TfidfVectorizer(stop_words="english")
question_vectors = vectorizer.fit_transform(questions)

print("FAQ Chatbot")
print("Ask me about Artificial Intelligence.")
print("Type 'exit' to stop.\n")

while True:
    user_question = input("You: ").lower().strip()

    if user_question == "exit":
        print("Bot: Goodbye!")
        break

    user_vector = vectorizer.transform([user_question])
    similarities = cosine_similarity(user_vector, question_vectors)

    best_match_index = similarities.argmax()
    best_score = similarities[0][best_match_index]

    if best_score > 0.2:
        best_question = questions[best_match_index]
        print("Bot:", faqs[best_question])
    else:
        print("Bot: Sorry, I could not find a matching answer.")