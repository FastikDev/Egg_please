export class TutorialState {
    constructor() {
        this.completedTutorials = {}
    }

    isCompleted(id) {
        return Boolean(this.completedTutorials[id])
    }

    complete(id) {
        this.completedTutorials[id] = true;
    }
}