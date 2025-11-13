export const Languages = {
    javascript: "18.15.0",
    typescript: "5.0.3",
    python: "3.10.0",
    java: "15.0.2",
    csharp: "6.12.0",
    php: "8.2.3"
}

export const CodeSnippets = {
    javascript: `// JavaScript starter snippet
function greet(name) {
    console.log("Hello, " + name + "!");
}

greet("World");`,

    typescript: `// TypeScript starter snippet
function greet(name: string): void {
    console.log(\`Hello, \${name}!\`);
}

greet("World");`,

    python: `# Python starter snippet
def greet(name):
    print(f"Hello, {name}!")

greet("World")`,

    java: `// Java starter snippet
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,

    csharp: `// C# starter snippet
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
    }
}`,

    php: `<?php
// PHP starter snippet
function greet($name) {
    echo "Hello, " . $name . "!";
}

greet("World");
?>`
}