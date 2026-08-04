export const ROLES = {
  super_admin: "super_admin",
  admin: "admin",
  organization_admin: "organization_admin",
};

export const ADMIN_ROLES = [ROLES.super_admin, ROLES.admin];

export const ORG_ROLE = [ROLES.organization_admin];

//organization card permission (create,delete)
export const ORG_CARD_PERMISSION = [ROLES.super_admin, ROLES.admin];

//workspace card permission (create,wallet,delete)
export const WORKSPACE_CARD_PERMISSION = [
  ROLES.admin,
  ROLES.super_admin,
  ROLES.organization_admin,
];

// assistant persmissions(create,update,etc...)
export const ASSISTANT_PERMISSION = [
  ROLES.admin,
  ROLES.super_admin,
  ROLES.organization_admin,
];

//campaign permissions(create,update,etc...)
export const CAMPAIGN_PERMISSION = [
  ROLES.admin,
  ROLES.super_admin,
  ROLES.organization_admin,
];

//switch organization permission
export const SWITCH_ORG = [ROLES.organization_admin];

//phone numbers pool page permissions
export const PHONE_NUMBER_PAGE = [
  ROLES.admin,
  ROLES.super_admin,
  ROLES.organization_admin,
];

//user page permissions
export const USER_PAGE = [
  ROLES.admin,
  ROLES.super_admin,
  ROLES.organization_admin,
];

//developer page (API keys) permissions
export const DEVELOPER_PAGE = [
  ROLES.super_admin,
  ROLES.admin,
  ROLES.organization_admin,
];

export const ORG_PAGE = [ROLES.admin, ROLES.super_admin];
export const WORKSPACE_PAGE = [
  ROLES.admin,
  ROLES.super_admin,
  ROLES.organization_admin,
];
