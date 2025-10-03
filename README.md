# Assignment 3: AI Augmented Concept


## Original Concept

**concept** Annotations \[Document, Library\]

**purpose** allow users to make and search through notes inside documents

**principle** When users read a document, they can make and view highlighting or text annotations in the document. Users can label annotations with tags. Users can also search for annotations in a document or library with a specific keyword or tag. 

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

search(library: Library, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** library exists  
&emsp;**effects** returns a list of annotations in the library that have content or tags matching criteria

**notes** Location is some representation of location in a file, not specified in the concept but assumed to exist natively in python/file representations

## AI-Augmented concept

**concept** Annotations \[Document, Library\]

**purpose** allow users to make and search through notes inside documents

**principle** When users read a document, they can make and view highlighting or text annotations in the document. Users can label annotations with tags. Users can also search for annotations in a document or library with specific keywords or about certain ideas.  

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

search(library: Library, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** library exists  
&emsp;**effects** returns a list of annotations in the library that have content or tags matching criteria

searchLLM(document: Document, description: String, llm: GeminiLLM): (annotations: List\[Annotations\\])  
&emsp;**requires** document and llm exist  
&emsp;**effects** uses llm to identify and return annotations in the document that fit the given description

searchLLM(library: Library, criteria: String): (annotations: List\[Annotations\\])  
&emsp;**requires** library and llm exist  
&emsp;**effects** uses llm to identify and return annotations in the library that fit the given description


**notes** Location is some representation of location in a file, not specified in the concept but assumed to exist natively in python/file representations

## UI Sketches

### Step 1 - Searching a Document

[Searching a document with AI](assets/Assignment3step1.png)

The LLM has the context of the user's search query, the document/library the user is currently in, and the annotations associated with that document/library
g. 

### Step 2 - Getting Results

[AI summary of results](assets/Assignment3step2.png)

### Step 3 - Explaining Results

[AI explaining why a result was included](assets/Assignment3step3.png)

### User Journey

Atlas (the user) has finished reading and annotating Great Expectations, and needs to make a report about some of the themes in the book. They use the AI-augmented search to find their annotations about character growth, and the application responds with an llm-generated overview of the search results and a list of annotations. Atlas can click on each search result to either go to its page or view an llm-generated reason as to why it was included and its relevance to the search criteria. 
