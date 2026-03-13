// import { useToast } from '@src/hooks/use-toast';
import { useToast } from '@src/context/ToastContext'

interface LoyaltyModule {
  id: number;
  name: string;
  key: string;
  description: string;
  icon: string;
  isActive: boolean;
  setupCompleted: boolean;
  settings: Record<string, any>;
  createdAt: string;
  updatedAt: string | null;
}

const staticModules: LoyaltyModule[] = [
  {
    id: 1,
    name: 'Points & Rewards',
    key: 'points_rewards',
    description: 'Reward customers with points for actions.',
    icon: '🎁',
    isActive: true,
    setupCompleted: true,
    settings: { earnRate: 1, redeemRate: 10 },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: null,
  },
  {
    id: 2,
    name: 'Referrals',
    key: 'referrals',
    description: 'Reward customers for referring others.',
    icon: '🔗',
    isActive: false,
    setupCompleted: false,
    settings: { referralBonus: 100 },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: null,
  },
  {
    id: 3,
    name: 'VIP Tiers',
    key: 'vip_tiers',
    description: 'Create loyalty tiers for your best customers.',
    icon: '👑',
    isActive: false,
    setupCompleted: false,
    settings: { tiers: [] },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: null,
  },
];

export function useModules() {
  // const { toast } = useToast();
  const { showToast } = useToast()

  const modules = staticModules;
  const isLoading = false;
  const error = null;

  const toggleModule = {
    mutate: ({ id, isActive }: { id: number; isActive: boolean }) => {
      console.log(`(Mock) Toggling module ${id} to isActive: ${isActive}`);
      showToast(
        'Module updated (mock)',
        `Module ${id} is now ${isActive ? 'active' : 'inactive'}.`
      );

      // toast({
      //   title: 'Module updated (mock)',
      //   description: `Module ${id} is now ${isActive ? 'active' : 'inactive'}.`,
      // });
    },
    // Add mutateAsync for consistency
    mutateAsync: ({ id, isActive }: { id: number; isActive: boolean }) => {
      console.log(`(Mock) ASYNC Toggling module ${id} to isActive: ${isActive}`);
      showToast(
        'Module updated (mock)',
        `Module ${id} is now ${isActive ? 'active' : 'inactive'}.`
      );
      

      // toast({
      //   title: 'Module updated (mock)',
      //   description: `Module ${id} is now ${isActive ? 'active' : 'inactive'}.`,
      // });
      return Promise.resolve(); // Return a resolved promise
    },
  };

  const updateModuleSettings = {
    mutate: ({ id, settings }: { id: number; settings: any }) => {
      console.log(`(Mock) Updating settings for module ${id}:`, settings);
      showToast(
        'Settings updated (mock)',
        `Module ${id} settings have been saved.`
      );

      // toast({
      //   title: 'Settings updated (mock)',
      //   description: `Module ${id} settings have been saved.`,
      // });
    },
    // --- FIX APPLIED HERE ---
    // Added 'mutateAsync' to match the expected interface of a TanStack Query mutation object.
    mutateAsync: ({ id, settings }: { id: number; settings: any }) => {
      console.log(`(Mock) ASYNC Updating settings for module ${id}:`, settings);
      showToast(
        'Settings updated (mock)',
        `Module ${id} settings have been saved.`
      );

      // toast({
      //   title: 'Settings updated (mock)',
      //   description: `Module ${id} settings have been saved.`,
      // });
      // Return a resolved promise to allow 'await' to work in the calling component.
      return Promise.resolve();
    },
  };

  const completeModuleSetup = {
    mutate: ({ id }: { id: number }) => {
      console.log(`(Mock) Completing setup for module ${id}`);
      showToast(
        'Setup completed (mock)',
        `Module ${id} setup has been marked as complete.`
      );

      // toast({
      //   title: 'Setup completed (mock)',
      //   description: `Module ${id} setup has been marked as complete.`,
      // });
    },
    // --- FIX APPLIED HERE ---
    // Added 'mutateAsync' to match the expected interface.
    mutateAsync: ({ id }: { id: number }) => {
      console.log(`(Mock) ASYNC Completing setup for module ${id}`);
      showToast(
        'Setup completed (mock)',
        `Module ${id} setup has been marked as complete.`
      );

      // toast({
      //   title: 'Setup completed (mock)',
      //   description: `Module ${id} setup has been marked as complete.`,
      // });
      // Return a resolved promise.
      return Promise.resolve();
    },
  };

  const getModuleByKey = (key: string): LoyaltyModule | undefined => {
    return modules.find((module) => module.key === key);
  };

  const getActiveModules = (): LoyaltyModule[] => {
    return modules.filter((module) => module.isActive);
  };

  const getInactiveModules = (): LoyaltyModule[] => {
    return modules.filter((module) => !module.isActive);
  };

  return {
    modules,
    isLoading,
    error,
    toggleModule,
    updateModuleSettings,
    completeModuleSetup,
    getModuleByKey,
    getActiveModules,
    getInactiveModules,
  };
}