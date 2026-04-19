export interface CommonImportOptions {
    server: string
    stackNamePrefix?: string
    imageRegistryProvider?: string
    imageRegistryAccount?: string
    autoUpdate?: boolean
    pollForUpdate?: boolean
    komodoEnvName?: string
    composeFileGlob?: string
    envFileGlob?: string
    folderGlob?: string
    ignoreFolderGlob?: string
    composeGlob?: string
    ignoreComposeGlob?: string
    allowGlobDot?: boolean
}