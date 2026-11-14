const ROOMS = { lobby: 10, study: 2 };

export class Room {
    constructor(name) {
        this.name = name;
        this.open = false;
        this.messages = [];
    }

    start() {
        if (!ROOMS[this.name]) return false;
        this.open = true;
        return true;
    }

    post(text) {
        this.messages.push(text);
    }
}
