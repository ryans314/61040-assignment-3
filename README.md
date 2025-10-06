# Assignment 3: AI Augmented Concept


## Original Concept

**concept** Annotations \[Document\]

**purpose** allow users to make and search through notes inside documents

**principle** When users read a document, they can make and view highlighting or text annotations in the document. Users can label annotations with tags. Users can also search for annotations in a document with a specific keyword or tag. 

**state**  

a set of Annotations with:  
&emsp;a document Document  
&emsp;a color Color  
&emsp;a content String  
&emsp;a location Location  
&emsp;a set of Tags

a set of Tags with:  
&emsp;a title String

**actions**  

createTag(title: String): (tag: Tag)  
&emsp;**requires** a tag with title does not already exist  
&emsp;**effects** creates a tag with title

createAnnotation(document: Document, color: Color, content: String, location: Location, tags: List\[Tag\]): (annotation: Annotation)  
&emsp;**requires** document exists, and location is a valid location in the document  
&emsp;**effects** creates and adds annotation with document, color, content, location, and tags to the set of Annotations

deleteAnnotation(annotation: Annotation)  
&emsp;**requires** annotation exists  
&emsp;**effects** removes annotation from the set of Annoations
 

search(document: Document, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** document exists  
&emsp;**effects** returns a list of annotations in the document that have content or tags matching criteria

<!-- search(library: Library, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** library exists  
&emsp;**effects** returns a list of annotations in the library that have content or tags matching criteria -->

**notes** Location is some representation of location in a file, not specified in the concept but assumed to exist natively in python/file representations

## AI-Augmented concept

**concept** Annotations \[Document\]

**purpose** allow users to make and search through notes inside documents

**principle** When users read a document, they can make and view highlighting or text annotations in the document. Users can label annotations with tags. Users can also search for annotations in a document with specific keywords or about certain ideas.  

**state**  

a set of Annotations with:  
&emsp;a document Document  
&emsp;a color Color  
&emsp;a content String  
&emsp;a location Location  
&emsp;a set of Tags

a set of Tags with:  
&emsp;a title String

**actions**  

createTag(title: String): (tag: Tag)  
&emsp;**requires** a tag with title does not already exist  
&emsp;**effects** creates a tag with title

createAnnotation(document: Document, color: Color, content: String, location: Location, tags: List\[Tag\]): (annotation: Annotation)  
&emsp;**requires** document exists, and location is a valid location in the document  
&emsp;**effects** creates and adds annotation with document, color, content, location, and tags to the set of Annotations

deleteAnnotation(annotation: Annotation)  
&emsp;**requires** annotation exists  
&emsp;**effects** removes annotation from the set of Annoations
 

search(document: Document, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** document exists  
&emsp;**effects** returns a list of annotations in the document that have content or tags matching criteria

<!-- search(library: Library, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** library exists  
&emsp;**effects** returns a list of annotations in the library that have content or tags matching criteria -->

searchLLM(document: Document, description: String, llm: GeminiLLM): (annotations: List\[Annotations\\])  
&emsp;**requires** document and llm exist  
&emsp;**effects** uses llm to identify and return annotations in the document that fit the given description

<!-- searchLLM(library: Library, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** library and llm exist  
&emsp;**effects** uses llm to identify and return annotations in the library that fit the given description -->


**notes** Location is some representation of location in a file, not specified in the concept but assumed to exist natively in python/file representations

## UI Sketches

### Step 1 - Searching a Document

![Searching a document with AI](assets/Assignment3step1.png)

The LLM has the context of the user's search query, the document/library the user is currently in, and the annotations associated with that document/library
g. 

### Step 2 - Getting Results

![AI summary of results](assets/Assignment3step2.png)

### Step 3 - Explaining Results

![AI explaining why a result was included](assets/Assignment3step3.png)

### User Journey

Atlas (the user) has finished reading and annotating Great Expectations, and needs to make a report about some of the themes in the book. They use the AI-augmented search to find their annotations about character growth, and the application responds with an llm-generated overview of the search results and a list of annotations. Atlas can click on each search result to either go to its page or view an llm-generated reason as to why it was included and its relevance to the search criteria. 


## Prompt Variants and Experiments

### Experiment 1 - Manual (non-LLM) Search

The first experiment/test case was the non-ai augmented annotation search. The purpose of this experiment was to make sure the non-ai features worked correctly, and to solidify the workflow. The user starts by creating a document, and then creates a number of annotations for that document, with different locations, annotation contents, and tags. The search should then be able to match exact substrings (case-insensitively) between the search criteria and the annotation's location text, content, or tags. 

This approach worked to identify and fix bugs in the basic search function and other Annotation bugs. From here, I created a gemini prompt that reflected what I wanted to see for ai-augmented search:

**Prompt 1:**
    
        You are an expert search engine for annotations. Given the following annotations and a search criteria, you will score the annotations based on how well they match the criteria. 
        You will also provide a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant.
        
    The structure of an annotation is as follows:
        {
            "index": "index of the annotation",
            "content": "the content of the annotation. This is what the user wrote",
            "tags": ["list", "of", "tags", "associated", "with", "the", "annotation"],
            "location_text": "the text at the location of the annotation in the document. This is what the user highlighted in the text."
        }
        
    Here is an example annotation:
        {
            "index": 0,
            "content": "Iconic introduction to the book, really draws the reader in.",
            "tags": ["foreshadowing", "introduction", "hook", "exciting"],
            "location_text": "Szeth-son-son-Vallano, Truthless of Shinovar, wore white on the day he was to kill a king."
        }

        ANNOTATIONS TO EVALUATE: 
        ${this.annotationsToString(annotations)}

    CRITICAL REQUIREMENTS:
        
        1. Score each annotation for relevance on a scale from 1 to 10, with 10 being incredibly relevant to the criteria, 1 being totally irrelevant, and 5 being towards the lower side of what is relevant.        
        2. Consider the content, tags, and location text of each annotation when determining relevance.",
        3. If an annotation's content or any of its tags exactly match the criteria, it should receive a ranking of at least 8.
        4. Return your response as a JSON object with the exact structure specified, without any additional text or formatting.
        5. Sort the results array in descending order based on the relevance score.
        6. Include EVERY annotation in the results, even if the score is very low.

        Return your response as a JSON object with this exact structure:
        {
            "results": [
                {
                    "index": "index of the annotation. This should match the index in the input.",
                    "score": "relevance score from 1 to 10",
                    "relevance_reason": "a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant. No more than 2 sentences.",
                }
            ]
        }
        
        Return ONLY the JSON object, with no additional text or formatting.

### Experiment 2 - Basic LLM-augmented search

This experiment had the exact same setup as experiment 1 (same annotations and search criteria), but used llm-augmented search instead of regular search. The goals of this experiment were to:
 1) Test that searchLLM could run and return without any bugs
 2) Ensure that LLM search could still identify exact matches

 This approach discovered issues with the LLM's response formatting, so additional reiterations were added to ensure that it returned a correctly formatted JSON. Additionally, the LLM scored many annotations higher than it should have (e.g. highly rating an annotation which mentioned a character from the same book as the searched character), so the prompt was changed to be stricter. 
    
**Prompt 2:**
    
        You are an expert search engine for annotations. Given the following annotations and a search criteria, you will score the annotations based on how well they match the criteria. 
        You will also provide a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant.
        
        Be rather strict with your scoring, and only give high scores to annotations that are very relevant to the criteria. For example, if the criteria is a character name, only give high scores to annotations that are specifically about that character. Annotations that are about related topics, but not specifically about that character, should receive scores of 3 or below.

    The structure of an annotation is as follows:
        {
            "index": "index of the annotation",
            "content": "the content of the annotation. This is what the user wrote",
            "tags": ["list", "of", "tags", "associated", "with", "the", "annotation"],
            "location_text": "the text at the location of the annotation in the document. This is what the user highlighted in the text."
        }
        
    Here is an example annotation:
        {
            "index": 0,
            "content": "Iconic introduction to the book, really draws the reader in.",
            "tags": ["foreshadowing", "introduction", "hook", "exciting"],
            "location_text": "Szeth-son-son-Vallano, Truthless of Shinovar, wore white on the day he was to kill a king."
        }

        ANNOTATIONS TO EVALUATE: 
        ${this.annotationsToString(annotations)}

    CRITICAL REQUIREMENTS:
        
        1. Score each annotation for relevance on a scale from 1 to 10, with 10 being incredibly relevant to the criteria, 1 being totally irrelevant, and 5 being towards the lower side of what is relevant.        
        2. Consider the content, tags, and location text of each annotation when determining relevance.",
        3. If an annotation's content or any of its tags exactly match the criteria, it should receive a ranking of at least 8.
        4. Return your response as a JSON object with the exact structure specified, without any additional text or formatting.
        5. Sort the results array in descending order based on the relevance score.
        6. Include EVERY annotation in the results, even if the score is very low.

        Return your response as a JSON object with this exact structure:
        {
            "results": [
                {
                    "index": "index of the annotation. This should match the index in the input.",
                    "score": "relevance score from 1 to 10",
                    "relevance_reason": "a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant. No more than 2 sentences.",
                }
            ]
        }
        
        Return ONLY the JSON object, with no additional text or formatting. Do not include any line breaks, indentation, backticks, or any other characters outside of the JSON object. Do not attempt to use markdown formatting.

### Experiment 3 - Searching with multiple annotated documents

This experiment checked if the LLM would wrongfully return annotations from other documents than the one being searched, and it in fact did do that at first. The critical requirements were changed to exclude annotations from other documents, as well as low scored annotations. 

**prompt 3**
        

        You are an expert search engine for annotations. Given the following annotations and a search criteria, you will score the annotations based on how well they match the criteria. 
        
        You will also provide a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant.
        
        Be rather strict with your scoring, and only give high scores to annotations that are very relevant to the criteria. For example, if the criteria is a character name, only give high scores to annotations that are specifically about that character. Annotations that are about related topics, but not specifically about that character, should receive scores of 3 or below.

        The structure of an annotation is as follows:
        {
            "document": "the title of the document the annotation is in",
            "index": "index of the annotation",
            "content": "the content of the annotation. This is what the user wrote",
            "tags": ["list", "of", "tags", "associated", "with", "the", "annotation"],
            "location_text": "the text at the location of the annotation in the document. This is what the user highlighted in the text."
        }
        
        Here is an example annotation:
        {
            "index": 0,
            "content": "Iconic introduction to the book, really draws the reader in.",
            "tags": ["foreshadowing", "introduction", "hook", "exciting"],
            "location_text": "Szeth-son-son-Vallano, Truthless of Shinovar, wore white on the day he was to kill a king."
        }

    DOCUMENT: "${document.title}"
    SEARCH CRITERIA: "${criteria}"

    ANNOTATIONS TO EVALUATE: 
        ${this.annotationsToString(annotations)}

    CRITICAL REQUIREMENTS:
        1. Score each annotation for relevance on a scale from 1 to 10, with 10 being incredibly relevant to the criteria, 1 being totally irrelevant, and 5 being towards the lower side of what is relevant.
        2. Consider the content, tags, and location text of each annotation when determining relevance.
        3. If an annotation's content or any of its tags exactly match the criteria, it should receive a ranking of at least 8.
        4. Return your response as a JSON object with the exact structure specified, without any additional text or formatting.
        5. Sort the results array in descending order based on the relevance score.
        6. NO MATTER WHAT, if an annotation is in the wrong document, it MUST NOT BE INCLUDED IN THE RESULTS. You should also not generate any explanation for why it was excluded.

        Return your response as a JSON object with this exact structure:
        {
            "results": [
                {
                    "index": "index of the annotation. This should match the index in the input.",
                    "score": "relevance score from 1 to 10",
                    "relevance_reason": "a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant. No more than 2 sentences.",
                }
            ]
        }
        
        Return ONLY the JSON object, with no additional text or formatting. Do not include any line breaks, indentation, backticks, or any other characters outside of the JSON object. Do not attempt to use markdown formatting.
        `
### Experiment 4 - Searching over annotation metadata

The goal of this experiment was to see if the LLM could search for annotations over metadata, e.g. the annotation color, or whether there was text associated with the annotation. It could not do this by default, so additional elements were added to allow it to access annotation color, and it was told that it can search over metadata. As the prompt got longer, it started to forget some of the other requirements (like the formatting), so additional reiterations were added.

**Prompt 4**

        You are an expert search engine for annotations. Given the following annotations and a search criteria, you will score the annotations based on how well they match the criteria. 
        
        You will also provide a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant.
        
        Your explanation should not reference anything about the implementaiton of the system, as it is being read by users who do not know about the system. Explanations should also not be comparative, as each explanation should stand on its own.
        
        Be rather strict with your scoring, and only give high scores to annotations that are very relevant to the criteria. For example, if the criteria is a character name, only give high scores to annotations that are specifically about that character. Annotations that are about related topics, but not specifically about that character, should receive scores of 3 or below.
        Additionally, you should be able to identify annotations by their metadata. For example, if an annotation's color is rbg(255, 0, 255), it should be shown when searching for purple annotations. 

        The structure of an annotation is as follows:
        {
            "document": "the title of the document the annotation is in",
            "index": "index of the annotation",
            "content": "the content of the annotation. This is what the user wrote",
            "tags": ["list", "of", "tags", "associated", "with", "the", "annotation"],
            "location_text": "the text at the location of the annotation in the document. This is what the user highlighted in the text."
            "color": "the color of the annotation, in rgb format"
        }
        
        Here is an example annotation:
        {
            "index": 0,
            "content": "Iconic introduction to the book, really draws the reader in.",
            "tags": ["foreshadowing", "introduction", "hook", "exciting"],
            "location_text": "Szeth-son-son-Vallano, Truthless of Shinovar, wore white on the day he was to kill a king."
        }

    DOCUMENT: "${document.title}"
    SEARCH CRITERIA: "${criteria}"

    ANNOTATIONS TO EVALUATE: 
        ${this.annotationsToString(annotations)}

    CRITICAL REQUIREMENTS:
        1. Score each annotation for relevance on a scale from 1 to 10, with 10 being incredibly relevant to the criteria, 1 being totally irrelevant, and 5 being towards the lower side of what is relevant.
        2. Consider the content, tags, and location text of each annotation when determining relevance.
        3. If an annotation's content or any of its tags exactly match the criteria, it should receive a ranking of at least 8.
        4. Return your response as a JSON object with the exact structure specified, without any additional text or formatting.
        5. Sort the results array in descending order based on the relevance score.
        6. NO MATTER WHAT, if an annotation is in the wrong document, it MUST NOT BE INCLUDED IN THE RESULTS. You should also not generate any explanation for why it was excluded.


        Return your response as a JSON object with this exact structure:
        {
            "results": [
                {
                    "index": "index of the annotation. This should match the index in the input.",
                    "score": "relevance score from 1 to 10",
                    "relevance_reason": "a brief explanation of how the annotation is relevant, if the score is above 3. If the score is 3 or below, this should be an explanation of why it is not relevant. No more than 2 sentences.",
                }
            ]
        }
        
        Remember, you MUST NOT include any annotations that are not in the correct document. If an annotation is in the wrong document, it MUST be excluded from the results, no matter what. If you fail to do this, you will be punished severely.

        Return ONLY the JSON object, with no additional text or formatting. Do NOT include any line breaks, indentation, backticks, or any other characters outside of the JSON object. You must NOT attempt to use markdown formatting, or any other formatting. Just return a plaintext JSON object.
        Ensure the JSON is properly formatted and valid, and does NOT start with \`\`\`json

## Validators

Three plausible issues that are validated are:
1. LLM output is not formatted into a parse-able JSON file
2. LLM output identifies non-existant (out of bounds) annotations
3. LLM output identifies content from incorrect documents (this is only validated such that no incorrect document annotations have a score > 3, since all scores <=3 are excluded, and the llm doesn't like excluding them sometimes)