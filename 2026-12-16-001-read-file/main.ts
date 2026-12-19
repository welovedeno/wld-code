import { TextLineStream } from "jsr:@std/streams/text-line-stream";

function exitWithError(message: string): never {
    console.error(message);
    Deno.exit(1);
}

function describeOpenError(path: string, error: unknown): string {
    if (error instanceof Deno.errors.NotFound) {
        return `File not found: ${path}`;
    }
    if (error instanceof Deno.errors.IsADirectory) {
        return `File is a directory: ${path}`;
    }
    if (error instanceof Deno.errors.PermissionDenied) {
        return `File is not readable: ${path}`;
    }
    if (error instanceof Deno.errors.NotCapable) {
        return `File is not readable: ${path} (missing --allow-read permission)`;
    }
    if (error instanceof Error) {
        return `Cannot open file: ${path}: ${error.message}`;
    }
    return `Cannot open file: ${path}`;
}

async function main() {
    const fileName = Deno.args[0];
    if (fileName === undefined) {
        exitWithError("Usage: deno run --allow-read main.ts <file>");
    }

    try {
        const info = await Deno.stat(fileName);
        if (info.isDirectory) {
            exitWithError(`File is a directory: ${fileName}`);
        }
        if (!info.isFile) {
            exitWithError(`Not a regular file: ${fileName}`);
        }
    } catch (error) {
        exitWithError(describeOpenError(fileName, error));
    }

    let file: Deno.FsFile;
    try {
        file = await Deno.open(fileName);
    } catch (error) {
        exitWithError(describeOpenError(fileName, error));
    }

    try {
        const lines = file.readable
            .pipeThrough(new TextDecoderStream())
            .pipeThrough(new TextLineStream());

        let lineNumber = 1;
        for await (const line of lines) {
            console.log(`${lineNumber}: ${line}`);
            lineNumber++;
        }
    } finally {
        // Reading file.readable to the end closes the handle. close() then
        // throws BadResource, which means the file is already closed.
        try {
            file.close();
        } catch (error) {
            if (!(error instanceof Deno.errors.BadResource)) {
                throw error;
            }
        }
    }
}

await main();
