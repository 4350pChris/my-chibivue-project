export interface RendererOptions<HostNode = RendererNode> {
    setElementText(node: HostNode, text: string): void;
}

export interface RendererNode {
    [key: string]: any
}

export interface RendererElement extends RendererNode {}

export type RootRenderFunction<HostElement = RendererElement> = (message: string, container: HostElement) => void;

export function createRenderer<HostElement = RendererElement>(options: RendererOptions<HostElement>) {
    const {setElementText: hostSetElementText} = options;

    const render: RootRenderFunction<HostElement> = (message, container) => {
        hostSetElementText(container, message);
    }

    return { render }
}