/**
 * Annotation Concept - AI Augmented Version
 */

import { privateEncrypt } from 'crypto';
import { GeminiLLM } from './gemini-llm';

interface Color {
    r: number;
    g: number;
    b: number;
}


//Document is primarily implemented in the Library concept,
//So this assignment uses a stub
interface Document {
    title: string;
}

//Location is heavily dependent on the Document implementation,
//So this assignment uses a stub which includes the text at the location
interface Location {
    start: number; //start index in document text
    end: number;   //end index in document text
    location_text: string; //text at the location 
}

interface Tag {
    title: string;
}

interface Annotation {
    document: Document;
    location: Location;
    content: string;
    color: Color;
    tags: Tag[];
}


export class AnnotationSystem {
    private annotations: Annotation[] = [];
    private tags: Tag[] = [];
    
    public addTag(tag: Tag): void {
        if (!this.tags.includes(tag)) {
            this.tags.push(tag);
        }
    }

    public removeTag(tag: Tag): void {
        this.tags = this.tags.filter(t => t !== tag);
    }

    public createAnnotation(document: Document, location: Location, content: string = "", color: Color = {"r": 0, "g": 0, "b": 0}, tags: Tag[] = []): Annotation {
        
        const annotation: Annotation = { document, location, content, color, tags };
        this.annotations.push(annotation);
        return annotation;
    }

    public deleteAnnotation(annotation: Annotation): void {
        this.annotations = this.annotations.filter(a => a !== annotation);
    }

    public displayAnnotations(): void {
        if (this.annotations.length === 0) {
            console.log("No annotations available.");
            return;
        }
        this.annotations.forEach((annotation, index) => {
            console.log(`Annotation ${index + 1}:`);
            console.log(` Document: ${annotation.document.title}`);
            console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
            console.log(` Content: ${annotation.content}`);
            console.log(` Color: rgb(${annotation.color.r}, ${annotation.color.g}, ${annotation.color.b})`);
            console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
            console.log('---------------------------------------');
        });
    }

    public search(document: Document, criteria: string): Annotation[] {
        const lowerCriteria = criteria.toLowerCase();
        return this.annotations.filter(annotation => 
            annotation.document === document && 
            (annotation.content.toLowerCase().includes(lowerCriteria) || 
             annotation.tags.some(tag => tag.title.toLowerCase().includes(lowerCriteria)) ||
             annotation.location.location_text.toLowerCase().includes(lowerCriteria)
            )
        );
    }

    private annotationsToString(annotations: Annotation[]): string {
        const annotationJSONs = annotations.map((annotation, index) => 
            `{
                "document": "${annotation.document.title}",
                "index": ${index},
                "content": "${annotation.content}",
                "tags": [${annotation.tags.map(tag => `"${tag.title}"`).join(", ")}],
                "location_text": "${annotation.location.location_text}",
                "color": "rgb(${annotation.color.r}, ${annotation.color.g}, ${annotation.color.b})"
            }`
        );
        return annotationJSONs.join(",\n");
    }
        
    private createSearchPrompt(document: Document, annotations: Annotation[], criteria: string): string {
        const criticalRequirements = [
            "1. Score each annotation for relevance on a scale from 1 to 10, with 10 being incredibly relevant to the criteria, 1 being totally irrelevant, and 5 being towards the lower side of what is relevant.",
            "2. Consider the content, tags, and location text of each annotation when determining relevance.",
            "3. If an annotation's content or any of its tags exactly match the criteria, it should receive a ranking of at least 8.",
            "4. Return your response as a JSON object with the exact structure specified, without any additional text or formatting.",
            "5. Sort the results array in descending order based on the relevance score.",
            "6. NO MATTER WHAT, if an annotation is in the wrong document, it MUST NOT BE INCLUDED IN THE RESULTS. You should also not generate any explanation for why it was excluded."
        ]

        return  `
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
        ${criticalRequirements.join('\n')}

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
        `
    }

    async searchLLM(document: Document, criteria: string, llm: GeminiLLM): Promise<{annotation: Annotation, score: number, reason: String}[]> {
        const prompt = this.createSearchPrompt(document, this.annotations, criteria);
        const response = await llm.executeLLM(prompt);
        
        //Validate the LLM output
        if (!this.validateLLMOutput(criteria, document, response)) {
            throw new Error("LLM output failed validation. See console for details.");
        }

        const llmResults = JSON.parse(response).results;
        
        const searchResults: {"annotation": Annotation, "score": number, "reason": String}[] = [];
        
        for (const result of llmResults) {
            const score = parseInt(result.score);
            if (score <= 3) continue; //filter out low scores

            searchResults.push({
                annotation: this.annotations[result.index],
                score: score,
                reason: result.relevance_reason,
            })
        }

        return searchResults;
    }

    public displaySearchResults(results: {annotation: Annotation, score: number, reason: String}[]): void {
        if (results.length === 0) {
            console.log("No relevant annotations found.");
            return;
        }
        results.forEach((result, index) => {
            console.log('---------------------------------------');
            console.log(`Result ${index + 1}:`);
            console.log(` Document: ${result.annotation.document.title}`);
            console.log(` Location: [${result.annotation.location.start}, ${result.annotation.location.end}] - "${result.annotation.location.location_text}"`);
            console.log(` Annotation Content: ${result.annotation.content}`);
            console.log(` Tags: ${result.annotation.tags.map(tag => tag.title).join(", ")}`);
            console.log(` Color: rgb(${result.annotation.color.r}, ${result.annotation.color.g}, ${result.annotation.color.b})`);
            console.log(` Score: ${result.score}`);
            console.log(` Reason: ${result.reason}`);
            console.log('---------------------------------------');
        });
    }

    public displayBasicSearchResults(annotations: Annotation[]): void {
        if (annotations.length === 0) {
            console.log("No relevant annotations found.");
            return;
        }
        annotations.forEach((annotation, index) => {
            console.log('---------------------------------------');
            console.log(`Result ${index + 1}:`);
            console.log(` Document: ${annotation.document.title}`);
            console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
            console.log(` Annotation Content: ${annotation.content}`);
            console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
            console.log(` Color: rgb(${annotation.color.r}, ${annotation.color.g}, ${annotation.color.b})`);
            console.log('---------------------------------------');
        });
    }

    private validateLLMOutput(searchCriteria: string, document: Document, output: string): boolean {
        const issues: string[] = [];

        try {
            const parsedResults = JSON.parse(output);
        } catch (error) {
            console.log("Error parsing JSON:", error);
            return false;
        }

        const parsedResults = JSON.parse(output);

        if (!parsedResults.results || !Array.isArray(parsedResults.results)) {
            console.log("Error: LLM output does not contain a valid 'results' array.");
            return false;
        }

        for (const result of parsedResults.results) {

            if (typeof result.index !== 'number' || result.index < 0 || result.index >= this.annotations.length) {
                issues.push(`LLM output contains an invalid annotation index: ${result.index}.\n`);
            } else {
                const annotation = this.annotations[result.index];
                if (annotation.document.title !== document.title && result.score > 3) {
                    issues.push(`LLM output includes annotation index ${result.index} which is in the wrong document. Expected ${document.title}, got ${annotation.document.title} Annotation Details: ${JSON.stringify(result)}`);
                }
            }
        }

        if (issues.length > 0) {
            console.log("Validation issues found:");
            issues.forEach(issue => console.log(`- ${issue}`));
            return false;
        }
        return true;
    }



}
