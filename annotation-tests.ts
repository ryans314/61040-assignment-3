/**
 * Concept Test Cases
 * 
 * Demonstrates both manual scheduling and LLM-assisted [concept]
 */

import { AnnotationSystem } from './annotation';
import { GeminiLLM, Config } from './gemini-llm';

/**
 * Load configuration from config.json
 */
function loadConfig(): Config {
    try {
        const config = require('../config.json');
        return config;
    } catch (error) {
        console.error('Error loading config.json. Please ensure it exists with your API key.');
        console.error('Error details:', (error as Error).message);
        process.exit(1);
    }
}

//Define Test Cases Below

/**
 * Test case 1: Manual Searching
 * Demonstrates adding annotations and manually searching them
 * 
 */
export async function testManualSearching(): Promise<void> {
    console.log('\n🧪 TEST CASE 1: Manual Searching');
    console.log('==================================');

    const annotationSystem = new AnnotationSystem();

    console.log("Adding annotations:")
    const document1 = { title: "The Way of Kings" };
    const location1 = { start: 0, end: 50, location_text: "Szeth-son-son-Vallano wore white on the day he was to kill a king." };
    const content1 = "Dramatic hook, symbolism of color, really characterizes the novel's political element."
    const tags1 = [{ title: "hook" }, {title: "foreshadowing"}]
    const annotation1 = annotationSystem.createAnnotation(document1, location1, content1, { r: 0, g: 0, b: 255 }, tags1);
    
    const location2 = { start: 83120, end: 83197, location_text: "Life before death, strength before weakness, journey before destination." };
    const content2 = "Very impactful, this will probably be a recurring theme throughout the series. Worth noting how this comes up again and how the meaning changes."
    const tags2 = [{ title: "theme" }, {title: "oaths"}]
    const annotation2 = annotationSystem.createAnnotation(document1, location2, content2, { r: 0, g: 255, b: 0 }, tags2);

    const location3 = { start: 123456, end: 123500, location_text: "The purpose of a storyteller is not to tell you how to think, but to give you questions to think upon" };
    const content3 = "";
    const tags3 = [{ title: "Hoid" }, {title: "Worldsingers"}, {title: "Worldhopper"}]
    const annotation3 = annotationSystem.createAnnotation(document1, location3, content3, { r: 0, g: 125, b: 125 }, tags3);

    const location4 = { start: 500, end: 550, location_text: "I’m old, son, repeating myself makes me eat the wrong flower." };
    const content4 = "Sus, Nathlis-like expression"
    const tags4 = [{ title: "Nalthis" }, {title: "Worldhopper"}]
    const annotation4 = annotationSystem.createAnnotation(document1, location4, content4, { r: 255, g: 0, b: 0 }, tags4);

    const document2 = { title: "Elantris" };
    const location5 = { start: 0, end: 50, location_text: "A city of gods, now a city of the dead." };
    const content5 = "Intriguing start, really makes me want to read more. The contrast between the city's former glory and its current state is striking."
    const tags5 = [{ title: "hook" }, {title: "setting"}, {title: "Worldhopper"}]
    const annotation5 = annotationSystem.createAnnotation(document2, location5, content5, { r: 255, g: 0, b: 0 }, tags5);

    console.log("Current Annotations:");
    annotationSystem.displayAnnotations();

    const searchCriteriaTags = "Worldhopper";

    const results = annotationSystem.search(document1, searchCriteriaTags);
    
    console.log(`Search results for criteria "${searchCriteriaTags}" in document "${document1.title}":`);
    annotationSystem.displayBasicSearchResults(results);

    // if (results.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results.forEach((annotation, index) => {
    //         console.log(`Result ${index + 1}:`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log('---------------------------------------');
    //     });
    // }

    const searchCriteriaContent = "szeth";
    const results2 = annotationSystem.search(document1, searchCriteriaContent);
    

    console.log(`Search results for criteria "${searchCriteriaContent}" in document "${document1.title}":`);
    annotationSystem.displayBasicSearchResults(results2);
    // if (results2.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results2.forEach((annotation, index) => {
    //         console.log(`Result ${index + 1}:`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log('---------------------------------------');
    //     }
    // )}

    if (!(results.includes(annotation3) && results.includes(annotation4) && results.length === 2)) {
        throw new Error("Test failed: Search by tags did not return expected annotations.");
    }
    if (!(results2.includes(annotation1) && results2.length === 1)) {
        throw new Error("Test failed: Search by content did not return expected annotations.");
    }
}

export async function testLLMSearchDirectly(): Promise<void> {
    console.log('\n🧪 TEST CASE 2: LLM Assisted Searching for text directly included');
    console.log('==================================');

    const annotationSystem = new AnnotationSystem();
    const config = loadConfig();
    const llm = new GeminiLLM(config);

    console.log("Adding annotations:")
    const document1 = { title: "The Way of Kings" };
    const location1 = { start: 0, end: 50, location_text: "Szeth-son-son-Vallano wore white on the day he was to kill a king." };
    const content1 = "Dramatic hook, symbolism of color, really characterizes the novel's political element."
    const tags1 = [{ title: "hook" }, {title: "foreshadowing"}]
    const annotation1 = annotationSystem.createAnnotation(document1, location1, content1, { r: 0, g: 0, b: 255 }, tags1);
    
    const location2 = { start: 83120, end: 83197, location_text: "Life before death, strength before weakness, journey before destination." };
    const content2 = "Very impactful, this will probably be a recurring theme throughout the series. Worth noting how this comes up again and how the meaning changes."
    const tags2 = [{ title: "theme" }, {title: "oaths"}]
    const annotation2 = annotationSystem.createAnnotation(document1, location2, content2, { r: 0, g: 255, b: 0 }, tags2);

    const location3 = { start: 123456, end: 123500, location_text: "The purpose of a storyteller is not to tell you how to think, but to give you questions to think upon" };
    const content3 = "";
    const tags3 = [{ title: "Hoid" }, {title: "Worldsingers"}, {title: "Worldhopper"}]
    const annotation3 = annotationSystem.createAnnotation(document1, location3, content3, { r: 0, g: 125, b: 125 }, tags3);

    const location4 = { start: 500, end: 550, location_text: "I’m old, son, repeating myself makes me eat the wrong flower." };
    const content4 = "Sus, Nathlis-like expression"
    const tags4 = [{ title: "Nalthis" }, {title: "Worldhopper"}]
    const annotation4 = annotationSystem.createAnnotation(document1, location4, content4, { r: 255, g: 0, b: 0 }, tags4);

    const document2 = { title: "Elantris" };
    const location5 = { start: 0, end: 50, location_text: "A city of gods, now a city of the dead." };
    const content5 = "Intriguing start, really makes me want to read more. The contrast between the city's former glory and its current state is striking."
    const tags5 = [{ title: "hook" }, {title: "setting"}, {title: "Worldhopper"}]
    const annotation5 = annotationSystem.createAnnotation(document2, location5, content5, { r: 255, g: 0, b: 0 }, tags5);

    console.log("Current Annotations:");
    annotationSystem.displayAnnotations();

    const searchCriteriaTags = "Worldhopper";

    const results = await annotationSystem.searchLLM(document1, searchCriteriaTags, llm);

    console.log(`Search results for criteria "${searchCriteriaTags}" in document "${document1.title}":`);
    annotationSystem.displaySearchResults(results);
    // if (results.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results.forEach((resultObject, index) => {
    //         const annotation = resultObject.annotation;
    //         const score = resultObject.score;
    //         const reason = resultObject.reason;
    //         console.log(`Result ${index + 1}:`);
    //         console.log(" document: ", annotation.document);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log(` Score: ${score}`);
    //         console.log(` Reason: ${reason}`);
    //         console.log('---------------------------------------');
    //     });
    // }

    const searchCriteriaContent = "szeth";
    const results2 = await annotationSystem.searchLLM(document1, searchCriteriaContent, llm);
    
    console.log(`Search results for criteria "${searchCriteriaContent}" in document "${document1.title}":`);
    annotationSystem.displaySearchResults(results2);

    // if (results2.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results2.forEach((resultObject, index) => {
    //         const annotation = resultObject.annotation;
    //         const score = resultObject.score;
    //         const reason = resultObject.reason;

    //         console.log(`Result ${index + 1}:`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log(` Score: ${score}`);
    //         console.log(` Reason: ${reason}`);
    //         console.log('---------------------------------------');
    //     }
    // )}

    // Strictly requiring the exact correct results, since all incorrect results are very irrelevant to the correct search criteria
    // Even with randomness in LLM, this should be consistent
    if (!(results.some(r => r.annotation === annotation3) && results.some(r => r.annotation === annotation4) && results.length === 2)) {
        throw new Error("Test failed: Search by tags did not return expected annotations.");
    }
    if (!(results2.some(r => r.annotation === annotation1) && results2.length === 1)) {
        throw new Error("Test failed: Search by content did not return expected annotations.");
    }
    console.log("LLM Assisted Searching test passed.");
}

export async function testLLMSearchBroadConcepts(): Promise<void> {
    console.log('\n🧪 TEST CASE 3: LLM Assisted Searching for broader concepts');
    console.log('==================================');

    const annotationSystem = new AnnotationSystem();
    const config = loadConfig();
    const llm = new GeminiLLM(config);

    console.log("Adding annotations:")
    const document1 = { title: "Elantris" };

    const location1 = { start: 0, end: 50, location_text: "Elantris was beautiful once. It was called the city of the gods: a place of power, radiance, and magic. Visitors say that the very stones glowed with an inner light, and that the city contained wondrous arcane marvels" };
    const content1 = "Interesting hook"
    const tags1 = [{ title: "hook" }, {title: "foreshadowing"}]
    const annotation1 = annotationSystem.createAnnotation(document1, location1, content1, { r: 0, g: 0, b: 255 }, tags1);

    const location2 = { start: 1000, end: 1100, location_text: "The Shaod is a transformation that occurs to certain individuals, granting them magical abilities. However, it is also a curse, as those who undergo the Shaod are shunned by society and often suffer from madness and despair." };
    const content2 = "Key worldbuilding element"
    const tags2 = [{ title: "worldbuilding" }, {title: "magic"}]
    const annotation2 = annotationSystem.createAnnotation(document1, location2, content2, { r: 0, g: 255, b: 0 }, tags2);

    const location3 = { start: 2000, end: 2100, location_text: "The political intrigue in Elantris is palpable, with various factions vying for power and influence. The tension between the religious authorities and the ruling class adds depth to the story." };
    const content3 = "Great political intrigue"
    const tags3 = [{ title: "politics" }, {title: "worldbuilding"}]
    const annotation3 = annotationSystem.createAnnotation(document1, location3, content3, { r: 0, g: 125, b: 125 }, tags3);

    const location4 = { start: 3000, end: 3100, location_text: "Smoke billowed in the night sky, fires blazing throughout the city. Screams were audible, rising from the darkness like the cries of the damned, and metal clanged against metal from someplace nearby" };
    const content4 = ""
    const tags4 = [{ title: "battle" }, {title: "imagery"}]
    const annotation4 = annotationSystem.createAnnotation(document1, location4, content4, { r: 255, g: 0, b: 0 }, tags4);

    const location5 = { start: 4000, end: 4100, location_text: "They were bare-chested, and their eyes seemed to burn. They looked like men, but their flesh was ridged and disfigured, as if a carved piece of metal had somehow been inserted beneath the skin." };
    const content5 = "Dakhor monks"
    const tags5 = [{ title: "battle" }, {title: "Dakhor"}]
    const annotation5 = annotationSystem.createAnnotation(document1, location5, content5, { r: 255, g: 125, b: 0 }, tags5);


    const document2 = { title: "The Way of Kings" };
    const location6 = { start: 0, end: 150, location_text: "Investiture manifests in many forms, tied to many places and many different gods. It is bound to a specific land - making it very difficult to transport. It resists. Try to carry this too far, and you'd find it increasingly difficult to move, as it became increasingly heavy. The same limitation restrains people who are themselves heavily invested. Radiants, spren - anyone Connected to Roshar is bound by these laws, and cannot travel farther than Ashyn or Braize." };
    const content6 = "Key worldbuilding element, very strong description of the underlying magic systems of Roshar and the cosmere"
    const tags6 = [{ title: "worldbuilding" }, {title: "magic"}, {title: "cosmere-aware"}]
    const annotation6 = annotationSystem.createAnnotation(document2, location6, content6, { r: 0, g: 0, b: 255 }, tags6);

    console.log("Current Annotations:");
    annotationSystem.displayAnnotations();

    const searchCriteria1 = "Examples/depictions of magic";
    const results1 = await annotationSystem.searchLLM(document1, searchCriteria1, llm);

    console.log(`Search results for criteria "${searchCriteria1}" in document "${document1.title}":`);
    annotationSystem.displaySearchResults(results1);

    // if (results1.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results1.forEach((resultObject, index) => {
    //         const annotation = resultObject.annotation;
    //         const score = resultObject.score;
    //         const reason = resultObject.reason;
    //         console.log(`Result ${index + 1}:`);
    //         console.log(" document: ", annotation.document);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log(` Score: ${score}`);
    //         console.log(` Reason: ${reason}`);
    //         console.log('---------------------------------------');
    //     });
    // }

    const searchCriteria2 = "Examples of Character development";
    const results2 = await annotationSystem.searchLLM(document1, searchCriteria2, llm);
    
    console.log(`Search results for criteria "${searchCriteria2}" in document "${document1.title}":`);
    annotationSystem.displaySearchResults(results2);

    // if (results2.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results2.forEach((resultObject, index) => {
    //         const annotation = resultObject.annotation;
    //         const score = resultObject.score;
    //         const reason = resultObject.reason;
    //         console.log(`Result ${index + 1}:`);
    //         console.log(" document: ", annotation.document);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log(` Score: ${score}`);
    //         console.log(` Reason: ${reason}`);
    //         console.log('---------------------------------------');
    //     });
    // }
}

export async function testLLMSearchMetadata(): Promise<void> {
    console.log('\n🧪 TEST CASE 3: LLM Assisted Searching for annotation metadata');
    console.log('==================================');

    const annotationSystem = new AnnotationSystem();
    const config = loadConfig();
    const llm = new GeminiLLM(config);

    console.log("Adding annotations:")
    const document1 = { title: "Elantris" };

    const location1 = { start: 0, end: 50, location_text: "Elantris was beautiful once. It was called the city of the gods: a place of power, radiance, and magic. Visitors say that the very stones glowed with an inner light, and that the city contained wondrous arcane marvels" };
    const content1 = "Interesting hook"
    const tags1 = [{ title: "hook" }, {title: "foreshadowing"}]
    const annotation1 = annotationSystem.createAnnotation(document1, location1, content1, { r: 0, g: 0, b: 255 }, tags1);

    const location2 = { start: 1000, end: 1100, location_text: "The Shaod is a transformation that occurs to certain individuals, granting them magical abilities. However, it is also a curse, as those who undergo the Shaod are shunned by society and often suffer from madness and despair." };
    const content2 = "Key worldbuilding element"
    const tags2 = [{ title: "worldbuilding" }, {title: "magic"}]
    const annotation2 = annotationSystem.createAnnotation(document1, location2, content2, { r: 0, g: 255, b: 0 }, tags2);

    const location3 = { start: 2000, end: 2100, location_text: "The political intrigue in Elantris is palpable, with various factions vying for power and influence. The tension between the religious authorities and the ruling class adds depth to the story." };
    const content3 = "Great political intrigue"
    const tags3 = [{ title: "politics" }, {title: "worldbuilding"}]
    const annotation3 = annotationSystem.createAnnotation(document1, location3, content3, { r: 0, g: 125, b: 125 }, tags3);

    const location4 = { start: 3000, end: 3100, location_text: "Smoke billowed in the night sky, fires blazing throughout the city. Screams were audible, rising from the darkness like the cries of the damned, and metal clanged against metal from someplace nearby" };
    const content4 = ""
    const tags4 = [{ title: "battle" }, {title: "imagery"}]
    const annotation4 = annotationSystem.createAnnotation(document1, location4, content4, { r: 255, g: 255, b: 0 }, tags4);

    const location5 = { start: 4000, end: 4100, location_text: "They were bare-chested, and their eyes seemed to burn. They looked like men, but their flesh was ridged and disfigured, as if a carved piece of metal had somehow been inserted beneath the skin." };
    const content5 = "Dakhor monks"
    const tags5 = [{ title: "battle" }, {title: "Dakhor"}]
    const annotation5 = annotationSystem.createAnnotation(document1, location5, content5, { r: 255, g: 125, b: 0 }, tags5);


    const document2 = { title: "The Way of Kings" };
    const location6 = { start: 0, end: 150, location_text: "Investiture manifests in many forms, tied to many places and many different gods. It is bound to a specific land - making it very difficult to transport. It resists. Try to carry this too far, and you'd find it increasingly difficult to move, as it became increasingly heavy. The same limitation restrains people who are themselves heavily invested. Radiants, spren - anyone Connected to Roshar is bound by these laws, and cannot travel farther than Ashyn or Braize." };
    const content6 = "Key worldbuilding element, very strong description of the underlying magic systems of Roshar and the cosmere"
    const tags6 = [{ title: "worldbuilding" }, {title: "magic"}, {title: "cosmere-aware"}]
    const annotation6 = annotationSystem.createAnnotation(document2, location6, content6, { r: 0, g: 0, b: 255 }, tags6);
    
    console.log("Current Annotations:");
    annotationSystem.displayAnnotations();

    const searchCriteria1 = "Yellow highlighted annotations";
    const results1 = await annotationSystem.searchLLM(document1, searchCriteria1, llm);
    
    console.log(`Search results for criteria "${searchCriteria1}" in document "${document1.title}":`);
    annotationSystem.displaySearchResults(results1);

    // if (results1.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results1.forEach((resultObject, index) => {
    //         const annotation = resultObject.annotation;
    //         const score = resultObject.score;
    //         const reason = resultObject.reason;
    //         console.log(`Result ${index + 1}:`);
    //         console.log(" document: ", annotation.document);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log(` Score: ${score}`);
    //         console.log(` Reason: ${reason}`);
    //         console.log(` color: rgb(${annotation.color.r}, ${annotation.color.g}, ${annotation.color.b})`);
    //         console.log('---------------------------------------');
    //     });
    // }

    const searchCriteria2 = "Annotaitons without any content";
    const results2 = await annotationSystem.searchLLM(document1, searchCriteria2, llm);
    
    console.log(`Search results for criteria "${searchCriteria2}" in document "${document1.title}":`);
    annotationSystem.displaySearchResults(results2);

    // if (results2.length === 0) {
    //     console.log("No annotations found matching the criteria.");
    // } else {
    //     results2.forEach((resultObject, index) => {
    //         const annotation = resultObject.annotation;
    //         const score = resultObject.score;
    //         const reason = resultObject.reason;
    //         console.log(`Result ${index + 1}:`);
    //         console.log(" document: ", annotation.document);
    //         console.log(` Location: [${annotation.location.start}, ${annotation.location.end}] - "${annotation.location.location_text}"`);
    //         console.log(` Content: ${annotation.content}`);
    //         console.log(` Tags: ${annotation.tags.map(tag => tag.title).join(", ")}`);
    //         console.log(` Score: ${score}`);
    //         console.log(` Reason: ${reason}`);
    //         console.log('---------------------------------------');
    //     });
    // }
}

/**
 * Main function to run all test cases
 */
async function main(): Promise<void> {
    console.log('Concept Test Suite');
    console.log('========================\n');
    
    // try {
        // Run manual searching test
        await testManualSearching();
        
        // Run LLM searching test
        await testLLMSearchDirectly();

        // Run LLM searching for broader concepts test
        await testLLMSearchBroadConcepts();

        // Run LLM searching for metadata test
        await testLLMSearchMetadata();

        console.log('\n✅ All tests completed successfully.');
    // } catch (error) {
    //     console.error('❌ Test error:', (error as Error).message);
    //     process.exit(1);
    // }
}

// Run the tests if this file is executed directly
if (require.main === module) {
    main();
}
