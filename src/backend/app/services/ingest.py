import os
from langchain.document_loaders import TextLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings

def ingest_codebase(path: str, persist_directory: str = "app/db/chroma"):
    docs = []
    for root, dirs, files in os.walk(path):
        for file in files:
            if file.endswith((".py", ".js", ".ts", ".txt", ".md")):
                full_path = os.path.join(root, file)
                try:
                    loader = TextLoader(full_path, encoding='utf-8')
                    docs.extend(loader.load())
                except Exception as e:
                    print(f"Error loading {file}: {e}")

    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    split_docs = splitter.split_documents(docs)

    vectordb = Chroma.from_documents(
        documents=split_docs,
        embedding=OpenAIEmbeddings(),
        persist_directory=persist_directory
    )
    vectordb.persist()