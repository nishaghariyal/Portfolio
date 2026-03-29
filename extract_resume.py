#!/usr/bin/env python3
import json
import os

# Try to extract from docx, if library is available
try:
    from docx import Document
    
    doc = Document('resume.docx')
    
    # Extract all text
    full_text = []
    for para in doc.paragraphs:
        if para.text.strip():
            full_text.append(para.text)
    
    print("Resume Content:")
    print("=" * 60)
    for line in full_text:
        print(line)
    print("=" * 60)
    print(json.dumps(full_text, indent=2))
    
except ImportError:
    print("python-docx not installed. Using fallback method...")
    print("Please install: pip install python-docx")
    # Basic extraction from DOCX (which is a ZIP file)
    import zipfile
    try:
        with zipfile.ZipFile('resume.docx', 'r') as zip_ref:
            xml_content = zip_ref.read('word/document.xml').decode('utf-8')
            # Extract text between tags
            import re
            texts = re.findall(r'<w:t[^>]*>([^<]+)</w:t>', xml_content)
            print("Resume Text Found:")
            print("\n".join(texts))
    except Exception as e:
        print(f"Error: {e}")
