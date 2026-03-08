export function generateApiKey() {
    return "sk_"+ crypto.randomUUID().replace(/-/g, "");
}