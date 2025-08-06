import * as vscode from "vscode";
import * as path from "path";

// Optimized interface with readonly properties
interface ISnippet {
  readonly prefix: string;
  readonly detail: string;
  readonly description: string;
  readonly body: string;
  readonly needsRouteTypeImport: boolean;
  readonly additionalImports?: readonly string[];
}

// Pre-compiled frozen object for better performance
const snippets = Object.freeze({
  rrc: {
    prefix: "rrc",
    detail: "React Router v7 Component",
    description: "React Router v7 component with arrow function",
    needsRouteTypeImport: false,
    body: `const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = () => {
\treturn (
\t\t<div>
\t\t\t$1
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrtc: {
    prefix: "rrtc",
    detail: "React Router v7 Typed Component",
    description: "React Router v7 component with Route.ComponentProps typing",
    needsRouteTypeImport: true,
    body: `const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ $1 }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$2
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrcl: {
    prefix: "rrcl",
    detail: "React Router v7 Component with Loader",
    description: "React Router v7 component with loader",
    needsRouteTypeImport: true,
    body: `export const loader = async ({ request, params }: Route.LoaderArgs) => {
\t$1
\treturn {};
};

const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ loaderData }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$2
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrca: {
    prefix: "rrca",
    detail: "React Router v7 Component with Action",
    description: "React Router v7 component with action",
    needsRouteTypeImport: true,
    body: `export const action = async ({ request, params }: Route.ActionArgs) => {
\tconst formData = await request.formData();
\t$1
\treturn { success: true };
};

const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ actionData }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$2
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrcla: {
    prefix: "rrcla",
    detail: "React Router v7 Component with Loader and Action",
    description: "React Router v7 component with loader and action",
    needsRouteTypeImport: true,
    body: `export const loader = async ({ request, params }: Route.LoaderArgs) => {
\t$1
\treturn {};
};

export const action = async ({ request, params }: Route.ActionArgs) => {
\tconst formData = await request.formData();
\t$2
\treturn { success: true };
};

const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ loaderData, actionData }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$3
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrl: {
    prefix: "rrl",
    detail: "React Router v7 Loader",
    description: "React Router v7 loader function",
    needsRouteTypeImport: true,
    body: `export const loader = async ({ request, params }: Route.LoaderArgs) => {
\t$1
\treturn {};
};`,
  },
  rra: {
    prefix: "rra",
    detail: "React Router v7 Action",
    description: "React Router v7 action function",
    needsRouteTypeImport: true,
    body: `export const action = async ({ request, params }: Route.ActionArgs) => {
\tconst formData = await request.formData();
\t$1
\treturn { success: true };
};`,
  },
  rrla: {
    prefix: "rrla",
    detail: "React Router v7 Loader and Action",
    description: "React Router v7 loader and action functions",
    needsRouteTypeImport: true,
    body: `export const loader = async ({ request, params }: Route.LoaderArgs) => {
\t$1
\treturn {};
};

export const action = async ({ request, params }: Route.ActionArgs) => {
\tconst formData = await request.formData();
\t$2
\treturn { success: true };
};`,
  },
  rrp: {
    prefix: "rrp",
    detail: "React Router v7 Page Component",
    description: "React Router v7 page component with meta",
    needsRouteTypeImport: true,
    body: `export const meta = ({}: Route.MetaArgs) => [
\t{ title: "\${1:Page Title}" },
\t{ name: "description", content: "\${2:Page description}" },
];

const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ $3 }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$4
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrpl: {
    prefix: "rrpl",
    detail: "React Router v7 Page with Loader",
    description: "React Router v7 page component with meta and loader",
    needsRouteTypeImport: true,
    body: `export const meta = ({}: Route.MetaArgs) => [
\t{ title: "\${1:Page Title}" },
\t{ name: "description", content: "\${2:Page description}" },
];

export const loader = async ({ request, params }: Route.LoaderArgs) => {
\t$3
\treturn {};
};

const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ loaderData }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$4
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrpa: {
    prefix: "rrpa",
    detail: "React Router v7 Page with Action",
    description: "React Router v7 page component with meta and action",
    needsRouteTypeImport: true,
    body: `export const meta = ({}: Route.MetaArgs) => [
\t{ title: "\${1:Page Title}" },
\t{ name: "description", content: "\${2:Page description}" },
];

export const action = async ({ request, params }: Route.ActionArgs) => {
\tconst formData = await request.formData();
\t$3
\treturn { success: true };
};

const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ actionData }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$4
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrpla: {
    prefix: "rrpla",
    detail: "React Router v7 Page with Loader and Action",
    description: "React Router v7 page component with meta, loader, and action",
    needsRouteTypeImport: true,
    body: `export const meta = ({}: Route.MetaArgs) => [
\t{ title: "\${1:Page Title}" },
\t{ name: "description", content: "\${2:Page description}" },
];

export const loader = async ({ request, params }: Route.LoaderArgs) => {
\t$3
\treturn {};
};

export const action = async ({ request, params }: Route.ActionArgs) => {
\tconst formData = await request.formData();
\t$4
\treturn { success: true };
};

const \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/} = ({ loaderData, actionData }: Route.ComponentProps) => {
\treturn (
\t\t<div>
\t\t\t$5
\t\t</div>
\t);
};

export default \${TM_FILENAME_BASE/(.*)/\${1:/pascalcase}/};`,
  },
  rrmeta: {
    prefix: "rrmeta",
    detail: "React Router v7 Meta Function",
    description: "React Router v7 meta function",
    needsRouteTypeImport: true,
    body: `export const meta = ({}: Route.MetaArgs) => [
\t{ title: "\${1:Page Title}" },
\t{ name: "description", content: "\${2:Page description}" },
];`,
  },
  rreb: {
    prefix: "rreb",
    detail: "React Router v7 Error Boundary",
    description: "React Router v7 error boundary component",
    needsRouteTypeImport: true,
    additionalImports: Object.freeze([
      'import { isRouteErrorResponse } from "react-router";',
    ]),
    body: `export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
\tlet message = "Oops!";
\tlet details = "An unexpected error occurred.";
\tlet stack: string | undefined;

\tif (isRouteErrorResponse(error)) {
\t\tmessage = error.status === 404 ? "404" : "Error";
\t\tdetails =
\t\t\terror.status === 404
\t\t\t\t? "The requested page could not be found."
\t\t\t\t: error.statusText || details;
\t} else if (import.meta.env.DEV && error && error instanceof Error) {
\t\tdetails = error.message;
\t\tstack = error.stack;
\t}

\treturn (
\t\t<main className="pt-16 p-4 container mx-auto">
\t\t\t<h1>{message}</h1>
\t\t\t<p>{details}</p>
\t\t\t{stack && (
\t\t\t\t<pre className="w-full p-4 overflow-x-auto">
\t\t\t\t\t<code>{stack}</code>
\t\t\t\t</pre>
\t\t\t)}
\t\t</main>
\t);
}`,
  },
} as const satisfies Record<string, ISnippet>);

// Pre-compiled snippet keys array for better iteration performance
const SNIPPET_KEYS = Object.keys(snippets) as (keyof typeof snippets)[];

// Cache for document content to avoid repeated reads
const documentCache = new Map<string, { content: string; version: number }>();

// Pre-compiled alignment spaces lookup table (more efficient than calculations)
const ALIGNMENT_SPACES = Object.freeze([
  "        ", // 0-3 chars: 8 spaces
  "       ", // 4 chars: 7 spaces
  "      ", // 5 chars: 6 spaces
  "     ", // 6 chars: 5 spaces
  "    ", // 7 chars: 4 spaces
  "   ", // 8 chars: 3 spaces
  "  ", // 9 chars: 2 spaces
  " ", // 10 chars: 1 space
  "", // 11+ chars: 0 spaces
]);

// Optimized alignment function using lookup table
const getAlignmentSpaces = (charCount: number): string =>
  ALIGNMENT_SPACES[Math.min(charCount - 3, ALIGNMENT_SPACES.length - 1)] || "";

// Optimized command handler with better error handling and early returns
const handleSmartSnippetCommand = async (
  snippet: ISnippet,
  range: vscode.Range
) => {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    return;
  }

  try {
    // Single edit operation for better performance
    await editor.edit((editBuilder) => {
      editBuilder.delete(range);
    });

    // Handle imports efficiently
    if (snippet.needsRouteTypeImport) {
      const fileNameBase = path.basename(
        editor.document.fileName,
        path.extname(editor.document.fileName)
      );
      const routeTypeImport = `import type { Route } from "./+types/${fileNameBase}";`;
      await insertImportIfNotPresent(editor, routeTypeImport);
    }

    // Process additional imports if they exist
    if (snippet.additionalImports?.length) {
      for (const importStr of snippet.additionalImports) {
        await insertImportIfNotPresent(editor, importStr);
      }
    }

    // Insert snippet
    await editor.insertSnippet(new vscode.SnippetString(snippet.body));
  } catch (error) {
    console.error("Error inserting snippet:", error);
  }
};

// Optimized completion provider with better filtering and caching
const createCompletionProvider = () => ({
  provideCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position
  ) {
    // Early exit if not at word boundary
    const lineText = document.lineAt(position).text;
    const wordRange = document.getWordRangeAtPosition(position);
    const currentWord = wordRange ? document.getText(wordRange) : "";

    if (!currentWord) {
      return [];
    }

    // Pre-allocate array with estimated size for better performance
    const completionItems: vscode.CompletionItem[] = [];

    // Optimized filtering using for-of loop (faster than Object.keys iteration)
    for (const key of SNIPPET_KEYS) {
      const snippet = snippets[key];

      // Skip non-matching prefixes early
      if (!snippet.prefix.startsWith(currentWord)) {
        continue;
      }

      // Create completion item with optimized label structure
      const completionItem = new vscode.CompletionItem(
        {
          label: snippet.prefix,
          detail: `${getAlignmentSpaces(snippet.prefix.length)}${
            snippet.detail
          }`,
        },
        vscode.CompletionItemKind.Snippet
      );

      // Set properties in one go for better performance
      Object.assign(completionItem, {
        command: {
          command: "rr7-snippets.insertSmartSnippet",
          title: "Insert RR7 Smart Snippet",
          arguments: [
            snippet,
            wordRange || new vscode.Range(position, position),
          ],
        },
        documentation: new vscode.MarkdownString(snippet.description),
        insertText: "",
        range: wordRange || new vscode.Range(position, position),
        sortText:
          snippet.prefix === currentWord
            ? `0${snippet.prefix}`
            : `1${snippet.prefix}`,
      });

      completionItems.push(completionItem);
    }

    return completionItems;
  },
});

// Optimized import insertion with document caching and better regex
const insertImportIfNotPresent = async (
  editor: vscode.TextEditor,
  importString: string
) => {
  const document = editor.document;
  const documentUri = document.uri.toString();
  const currentVersion = document.version;

  // Use cached content if available and version matches
  let text: string;
  const cached = documentCache.get(documentUri);
  if (cached && cached.version === currentVersion) {
    text = cached.content;
  } else {
    text = document.getText();
    documentCache.set(documentUri, { content: text, version: currentVersion });
  }

  // Quick check using includes (faster than regex for simple cases)
  if (text.includes(importString)) {
    return;
  }

  // More efficient line-by-line processing
  const lines = text.split("\n");
  let lastImportLine = -1;

  // Optimized loop with early termination
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith("import ") || trimmed.startsWith("import type ")) {
      lastImportLine = i;
    } else if (
      trimmed &&
      !trimmed.startsWith("//") &&
      !trimmed.startsWith("/*")
    ) {
      // Stop at first non-import, non-comment line
      break;
    }
  }

  const insertPosition = new vscode.Position(lastImportLine + 1, 0);
  const textToInsert =
    lastImportLine === -1 && lines.length > 0
      ? `${importString}\n\n`
      : `${importString}\n`;

  await editor.edit((editBuilder) => {
    editBuilder.insert(insertPosition, textToInsert);
  });
};

// Clean up cache periodically to prevent memory leaks
const cleanupCache = () => {
  if (documentCache.size > 50) {
    // Reasonable limit
    documentCache.clear();
  }
};

export function activate(context: vscode.ExtensionContext) {
  // Register command with optimized handler
  const smartSnippetCommand = vscode.commands.registerCommand(
    "rr7-snippets.insertSmartSnippet",
    handleSmartSnippetCommand
  );

  // Register completion provider with optimized implementation
  const provider = vscode.languages.registerCompletionItemProvider(
    ["typescript", "typescriptreact", "javascript", "javascriptreact"],
    createCompletionProvider(),
    "r" // Trigger on 'r' character
  );

  // Set up periodic cache cleanup
  const cleanupInterval = setInterval(cleanupCache, 300000); // Every 5 minutes

  // Clean up resources on deactivation
  context.subscriptions.push(smartSnippetCommand, provider, {
    dispose: () => clearInterval(cleanupInterval),
  });
}

export function deactivate() {
  // Clean up cache on deactivation
  documentCache.clear();
}
