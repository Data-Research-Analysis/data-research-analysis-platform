import { DBDriver } from "../drivers/DBDriver.js";
import { EDataSourceType } from "../types/EDataSourceType.js";
import { DRAHub } from "../models/DRAHub.js";
import { DRAArticle } from "../models/DRAArticle.js";
import _ from "lodash";

export interface IHubInput {
    slug?: string | null;
    label: string;
    url: string;
    anchor: string;
    sort_order?: number | null;
    active?: boolean;
}

export interface IHubWithCount extends DRAHub {
    article_count: number;
}

export class HubProcessor {
    private static instance: HubProcessor;
    private constructor() {}

    public static getInstance(): HubProcessor {
        if (!HubProcessor.instance) {
            HubProcessor.instance = new HubProcessor();
        }
        return HubProcessor.instance;
    }

    private async getManager() {
        const driver = await DBDriver.getInstance().getDriver(EDataSourceType.POSTGRESQL);
        if (!driver) {
            return null;
        }
        return (await driver.getConcreteDriver()).manager;
    }

    private slugify(value: string): string {
        const base = _.kebabCase(value).substring(0, 200);
        return base || 'hub';
    }

    private async generateUniqueSlug(manager: any, rawSlug: string, excludeId?: number): Promise<string> {
        const base = this.slugify(rawSlug);
        let candidate = base;
        let suffix = 2;
        while (true) {
            const existing = await manager.findOne(DRAHub, { where: { slug: candidate } });
            if (!existing || existing.id === excludeId) {
                return candidate;
            }
            candidate = `${base}-${suffix}`;
            suffix += 1;
        }
    }

    private async withCounts(manager: any, hubs: DRAHub[]): Promise<IHubWithCount[]> {
        const result: IHubWithCount[] = [];
        for (const hub of hubs) {
            const count = await manager.count(DRAArticle, { where: { hub_id: hub.id } });
            result.push({ ...hub, article_count: count });
        }
        return result;
    }

    async getHubs(activeOnly: boolean = false): Promise<IHubWithCount[]> {
        const manager = await this.getManager();
        if (!manager) {
            return [];
        }
        try {
            const where = activeOnly ? { active: true } : {};
            const hubs = await manager.find(DRAHub, { where, order: { sort_order: 'ASC', id: 'ASC' } });
            return await this.withCounts(manager, hubs);
        } catch (error) {
            console.log('getHubs error', error);
            return [];
        }
    }

    async getPublicHubs(): Promise<IHubWithCount[]> {
        return this.getHubs(true);
    }

    async getHub(hubId: number): Promise<IHubWithCount | null> {
        const manager = await this.getManager();
        if (!manager) {
            return null;
        }
        try {
            const hub = await manager.findOne(DRAHub, { where: { id: hubId } });
            if (!hub) {
                return null;
            }
            const [withCount] = await this.withCounts(manager, [hub]);
            return withCount;
        } catch (error) {
            console.log('getHub error', error);
            return null;
        }
    }

    async getHubBySlug(slug: string): Promise<DRAHub | null> {
        const manager = await this.getManager();
        if (!manager) {
            return null;
        }
        try {
            return await manager.findOne(DRAHub, { where: { slug } });
        } catch (error) {
            console.log('getHubBySlug error', error);
            return null;
        }
    }

    async addHub(input: IHubInput): Promise<DRAHub | null> {
        const manager = await this.getManager();
        if (!manager) {
            return null;
        }
        try {
            const hub = new DRAHub();
            hub.label = input.label;
            const desiredSlug = input.slug?.trim() ? input.slug : input.label;
            hub.slug = await this.generateUniqueSlug(manager, desiredSlug);
            hub.url = input.url;
            hub.anchor = input.anchor;
            hub.sort_order = input.sort_order ?? 0;
            hub.active = input.active ?? true;
            return await manager.save(hub);
        } catch (error) {
            console.log('addHub error', error);
            return null;
        }
    }

    async editHub(hubId: number, input: IHubInput): Promise<boolean> {
        const manager = await this.getManager();
        if (!manager) {
            return false;
        }
        try {
            const hub = await manager.findOne(DRAHub, { where: { id: hubId } });
            if (!hub) {
                return false;
            }
            hub.label = input.label;
            if (input.slug !== undefined && input.slug !== null) {
                const desiredSlug = input.slug.trim() || input.label;
                hub.slug = await this.generateUniqueSlug(manager, desiredSlug, hub.id);
            }
            hub.url = input.url;
            hub.anchor = input.anchor;
            if (input.sort_order !== undefined && input.sort_order !== null) {
                hub.sort_order = input.sort_order;
            }
            if (input.active !== undefined) {
                hub.active = input.active;
            }
            await manager.save(hub);
            return true;
        } catch (error) {
            console.log('editHub error', error);
            return false;
        }
    }

    /**
     * Deactivate a hub rather than hard-deleting it when articles still point
     * at it, so historical article relationships are never orphaned. A hub with
     * no articles is removed outright.
     */
    async deleteHub(hubId: number): Promise<{ success: boolean; deactivated: boolean }> {
        const manager = await this.getManager();
        if (!manager) {
            return { success: false, deactivated: false };
        }
        try {
            const hub = await manager.findOne(DRAHub, { where: { id: hubId } });
            if (!hub) {
                return { success: false, deactivated: false };
            }
            const count = await manager.count(DRAArticle, { where: { hub_id: hubId } });
            if (count > 0) {
                hub.active = false;
                await manager.save(hub);
                return { success: true, deactivated: true };
            }
            await manager.delete(DRAHub, { id: hubId });
            return { success: true, deactivated: false };
        } catch (error) {
            console.log('deleteHub error', error);
            return { success: false, deactivated: false };
        }
    }
}