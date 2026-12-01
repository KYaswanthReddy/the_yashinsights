export interface RouteDefinition {
  path: string;
  title: string;
  guard?: () => boolean;
  handler: () => void | Promise<void>;
}

export class ClientRouter {
  private routes = new Map<string, RouteDefinition>();

  register(route: RouteDefinition): void {
    this.routes.set(route.path, route);
  }

  async navigate(path: string): Promise<boolean> {
    const route = this.routes.get(path);
    if (!route) {
      return false;
    }
    if (route.guard && !route.guard()) {
      return false;
    }
    await route.handler();
    return true;
  }

  listRoutes(): string[] {
    return Array.from(this.routes.keys());
  }
}

export const router = new ClientRouter();
