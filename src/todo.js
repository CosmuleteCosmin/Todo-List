export default class Todo {
    constructor(title, description, dueDate, priority, checkList = []) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = false;
        this.checkList = checkList;
        this.id = Date.now() + Math.random();
    }

    addCheckListItem(itemTitle) {
        this.checkList.push({title: itemTitle, completed: false});
    }

    toggleComplete() {
        this.completed = !this.completed;
    }

    changePriority(newPriority) {
        this.priority = newPriority;
    }

    updateDetails(updates) {
        Object.assign(this, updates);
    }
}
