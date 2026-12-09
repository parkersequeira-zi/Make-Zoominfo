function formatWebhookSubscriptions(inputArray, fullPayload) {
    if(!inputArray || inputArray.length < 1) return

    const result = inputArray.map(item => {
        const actions = item.split('_');

        return {
            "eventType": actions[0],
            "objectType": actions[1],
            "fullPayload": fullPayload
        }
    });

    return result
}