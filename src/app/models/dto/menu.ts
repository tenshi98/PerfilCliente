export class Menu {
    name: string;
    type: string;
    path: string;
    options: Array<OptionsMenu>;

    constructor(name: string, type: string, path: string, options: Array<OptionsMenu>) {
        this.name = name;
        this.type = type;
        this.path = path;
        this.options = options;
    }
}

export class OptionsMenu {
    name: string;
    path: string;

    constructor(name: string, path: string) {
        this.name = name;
        this.path = path;
    }
}

