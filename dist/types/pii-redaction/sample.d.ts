/** The sample: a double charge support request from Sofia Ramirez, with a Luhn-valid test card. */
export declare const piiSampleMessage = "Hi, this is Sofia Ramirez. I was charged twice for my October 24 order on the card 4539 1488 0343 6467. Could you refund the duplicate $48.00? You can reach me at sofia.ramirez@fastmail.com or +1 415 555 0132.";
export declare const piiSampleNames: string[];
/** The simulated reply, placeholders included, as the model would send it. */
export declare const piiSampleReply = "Thanks, [NAME_1]. I can see two charges of $48.00 on [CARD_1] from October 24, and the second one is a duplicate. I have started a refund, which usually lands in 3 to 5 business days. A confirmation is on its way to [EMAIL_1], and we will text [PHONE_1] if we need anything else.";
