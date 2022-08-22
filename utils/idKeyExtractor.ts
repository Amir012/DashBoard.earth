interface WithId {
    id: number | string;
}

export const idKeyExtractor = (object: WithId) => {
    return object.id.toString();
};
