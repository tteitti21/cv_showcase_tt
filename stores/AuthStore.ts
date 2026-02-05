/* eslint-disable no-console */
import { action, makeObservable, runInAction } from 'mobx';
import apiAgent from '../api/apiAgent';
import UserStore from './UserStore';
import type { OrganizationType } from '../types/User';

class AuthStore {
  constructor() {
    makeObservable(this, {
      register: action,
      restore: action,
    });
  }

  async getUserData() {
    if (!UserStore.anonKey) return;
    //const data = await apiAgent.AnonUser.getUserData(UserStore.anonKey);
    // TODO, restore once backend or another local solution has been made
    const data = {
      anonymousKey: UserStore.anonKey,
      organizationId: 1,
      suborganizationId: 1,
      lastActive: '2025-02-14T14:31:25.019Z',
      createdAt: '2025-02-14T13:46:41.036Z',
      updatedAt: '2025-02-14T14:31:25.019Z',
      suborganization: {
        id: '1',
        name: 'Suborganization 1',
        organizationId: '1',
        key: '123456',
        lastActive: '2025-02-14T14:31:25.019Z',
        access: 'all',
      },
      organization: {
        id: '1',
        name: 'Organization 1',
        accepted: 'true',
        key: '654321',
        lastActive: '2025-02-14T14:31:25.019Z',
      },
    };
    if (!data) return;
    let unitName = null;
    if (data.suborganization) {
      unitName = data.suborganization.name;
    } else if (data.organization) {
      unitName = data.organization.name;
    }
    if (unitName) UserStore.setUnitName(unitName);
    /* TODO, restore when backend has been implemented
    if (data.lastActive) UserStore.setLastActive(data.lastActive);
    await apiAgent.AnonUser.putLastActive(UserStore.anonKey);*/
  }

  /** Registers user to anon_db. Creates anonymous-key and saves it to devices memory. */
  async register({
    username,
    OrganizationType,
  }: {
    username: string;
    OrganizationType: OrganizationType;
  }) {
    const anonKey = await UserStore.setToken(username);
    OrganizationType.anonymousKey = anonKey as string;
    /*const response = await apiAgent.Organization.registerToOrganization(
      OrganizationType
    );*/
    // TODO, restore functionality when either backend or local solution has been implemented.
    const response = {
      organizationId: 1,
      suborganizationId: 1,
    };
    if (response) {
      await this.storageSaveUserData(
        response.organizationId,
        response.suborganizationId
      );
      console.log('Anonkey generated and registered to the server.');
    }
  }

  /** Saves anonkey that exists in dtb to phones memory. Fetches organization information
   and sets them too. */
  async restore({ username }: { username: string }) {
    /* TODO, restore functionality once either backend or local solution has been implemented.
    const anonKey: string = (await UserStore.setToken(username)) as string;
    const response = await apiAgent.AnonUser.getUserData(anonKey);
    if (!response) return;
    await this.storageSaveUserData(
      response.organizationId,
      response.suborganizationId
    );
    this.storageLoadToken();
    if (response.organization) {
      if (response.suborganization) {
        UserStore.setUnitName(response.suborganization.name);
      }
      UserStore.setUnitName(response.organization.name);
    }
    if (response.lastActive) UserStore.setLastActive(response.lastActive);
    await apiAgent.AnonUser.putLastActive(UserStore.anonKey);
    */
  }

  async changeUnit(registrationCode: string) {
    /* TODO, restore functionality once either backend or local solution has been implemented.
    const anonkey = UserStore.anonKey;
    const response = await apiAgent.Organization.changeOrganization({
      anonymousKey: anonkey,
      registrationCode: registrationCode,
    });
    if (response) {
      await this.storageSaveUserData(
        response.organizationId,
        response.suborganizationId
      );
    } */
  }

  /** On registration saves anonymous-key and organization data
     to phone's memory. */
  storageSaveUserData = async (orgId?: number, suborgId?: number) => {
    try {
      if (orgId) {
        runInAction(() => (UserStore.organizationId = orgId));
      }
      if (suborgId) runInAction(() => (UserStore.suborganizationId = suborgId));
    } catch (err) {
      console.warn('Error saving anonymouskey.', err);
    }
  };

  // Delete user from DB and remove data from AsyncStrorage and cancel notifications
  deleteUser = async () => {
    try {
      // TODO, restore once backend or local solution has been implemented
      //await apiAgent.AnonUser.deleteUserData(UserStore.anonKey);
      await UserStore.deleteUser();
    } catch (error) {
      console.log(`Error deleting user: ${error}`);
      throw error;
    }
  };
}

export default new AuthStore();
