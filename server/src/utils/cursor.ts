interface CursorPayload{
    createdAt: string,
    id: string
}

// Encode cursor (server -> client)
export const encodeCursor = (data: {createdAt: Date, id: string}) : string =>{

    // Build the payload
    const payload: CursorPayload = {
        createdAt: data.createdAt.toISOString(),
        id: data.id
    };

    // Return payload as base64 encoded string
    return Buffer.from(JSON.stringify(payload)).toString("base64");
}

// Decode cursor (client -> db)
export const decodeCursor = (cursor: string) : { createdAt: Date, id: string } => {
    try{
        // Decode the cursor
        const decoded = Buffer.from(cursor, "base64").toString("utf-8");

        // Parse from json
        const parsed : CursorPayload = JSON.parse(decoded);

        if(!parsed.createdAt || !parsed.id) {
            throw new Error("Invalid cursor structure");
        }
        // Return createdAt and id
        return {
            createdAt: new Date(parsed.createdAt),
            id: parsed.id
        };
    }catch(err){
        throw new Error("Invalid cursor");
    }
}