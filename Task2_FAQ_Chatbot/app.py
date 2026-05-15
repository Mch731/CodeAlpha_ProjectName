import nltk
import string
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

nltk.download("punkt")
nltk.download("stopwords")

faqs = {
    "what is artificial intelligence": "Artificial Intelligence is the simulation of human intelligence by machines.",
    "what is machine learning": "Machine Learning allows computers to learn from data.",
    "what is deep learning": "Deep Learning uses neural networks to solve complex problems.",
    "what is nlp": "NLP means Natural Language Processing. It helps computers understand human language.",
    "what is computer vision": "Computer Vision allows computers to understand images and videos.",
    "what is a chatbot": "A chatbot is a program that simulates conversation with users."
}

def preprocess_text(text):
    text = text.lower()
    tokens = word_tokenize(text)
    stop_words = set(stopwords.words("english"))

    cleaned_tokens = []
    for word in tokens:
        if word not in stop_words and word not in string.punctuation:
            cleaned_tokens.append(word)

    return " ".join(cleaned_tokens)

questions = list(faqs.keys())
processed_questions = [preprocess_text(q) for q in questions]

vectorizer = TfidfVectorizer()
question_vectors = vectorizer.fit_transform(processed_questions)

print("FAQ Chatbot")
print("Ask me about Artificial Intelligence.")
print("Type 'exit' to stop.\n")

while True:
    user_question = input("You: ")

    if user_question.lower().strip() == "exit":
        print("Bot: Goodbye!")
        break

    processed_user_question = preprocess_text(user_question)
    user_vector = vectorizer.transform([processed_user_question])

    similarities = cosine_similarity(user_vector, question_vectors)
    best_match_index = similarities.argmax()
    best_score = similarities[0][best_match_index]

    if best_score > 0.2:
        best_question = questions[best_match_index]
        print("Bot:", faqs[best_question])
    else:
        print("Bot: Sorry, I could not find a matching answer.")