import { test_data } from "./test_data.js"

export default async function generateTests() {
    // Fetch data, compute test cases, etc.
    const testCases = [];
    const totalTestData = test_data.length

    for (let i = 0; i < totalTestData; i++) {
        testCases.push({
            description: `Test case of page range ${test_data[i].page_range}`,
            vars: {
                screenplay_text: test_data[i].screenplay_text,
                previous_context: test_data[i].previous_context,
            },
        });
    }

    return testCases;
};

