import * as migration_20260414_071208_add_quote_requests from './20260414_071208_add_quote_requests';
import * as migration_20260414_081215_add_contact_submissions from './20260414_081215_add_contact_submissions';
import * as migration_20260414_085148_add_events_and_user_roles from './20260414_085148_add_events_and_user_roles';
import * as migration_20260414_095050_add_resources_collection from './20260414_095050_add_resources_collection';
import * as migration_20260414_113848_add_awards_and_csr from './20260414_113848_add_awards_and_csr';
import * as migration_20260414_115825_add_team_members from './20260414_115825_add_team_members';
import * as migration_20260415_094920_add_newsletter_subscribers from './20260415_094920_add_newsletter_subscribers';
import * as migration_20260505_090724_quote_request_client_portal_fields from './20260505_090724_quote_request_client_portal_fields';
import * as migration_20260507_home_hero_headline_copy from './20260507_home_hero_headline_copy';
import * as migration_20260517_home_hero_copy from './20260517_home_hero_copy';
import * as migration_20260603_home_hero_alum_spelled_out from './20260603_home_hero_alum_spelled_out';
import * as migration_20260610_185908 from './20260610_185908';
import * as migration_20260625_add_whatsapp_secondary from './20260625_add_whatsapp_secondary';
import * as migration_20261215_add_hr_email from './20261215_add_hr_email';

export const migrations = [
  {
    up: migration_20260414_071208_add_quote_requests.up,
    down: migration_20260414_071208_add_quote_requests.down,
    name: '20260414_071208_add_quote_requests',
  },
  {
    up: migration_20260414_081215_add_contact_submissions.up,
    down: migration_20260414_081215_add_contact_submissions.down,
    name: '20260414_081215_add_contact_submissions',
  },
  {
    up: migration_20260414_085148_add_events_and_user_roles.up,
    down: migration_20260414_085148_add_events_and_user_roles.down,
    name: '20260414_085148_add_events_and_user_roles',
  },
  {
    up: migration_20260414_095050_add_resources_collection.up,
    down: migration_20260414_095050_add_resources_collection.down,
    name: '20260414_095050_add_resources_collection',
  },
  {
    up: migration_20260414_113848_add_awards_and_csr.up,
    down: migration_20260414_113848_add_awards_and_csr.down,
    name: '20260414_113848_add_awards_and_csr',
  },
  {
    up: migration_20260414_115825_add_team_members.up,
    down: migration_20260414_115825_add_team_members.down,
    name: '20260414_115825_add_team_members',
  },
  {
    up: migration_20260415_094920_add_newsletter_subscribers.up,
    down: migration_20260415_094920_add_newsletter_subscribers.down,
    name: '20260415_094920_add_newsletter_subscribers',
  },
  {
    up: migration_20260505_090724_quote_request_client_portal_fields.up,
    down: migration_20260505_090724_quote_request_client_portal_fields.down,
    name: '20260505_090724_quote_request_client_portal_fields',
  },
  {
    up: migration_20260507_home_hero_headline_copy.up,
    down: migration_20260507_home_hero_headline_copy.down,
    name: '20260507_home_hero_headline_copy',
  },
  {
    up: migration_20260517_home_hero_copy.up,
    down: migration_20260517_home_hero_copy.down,
    name: '20260517_home_hero_copy',
  },
  {
    up: migration_20260603_home_hero_alum_spelled_out.up,
    down: migration_20260603_home_hero_alum_spelled_out.down,
    name: '20260603_home_hero_alum_spelled_out',
  },
  {
    up: migration_20260610_185908.up,
    down: migration_20260610_185908.down,
    name: '20260610_185908'
  },
  {
    up: migration_20260625_add_whatsapp_secondary.up,
    down: migration_20260625_add_whatsapp_secondary.down,
    name: '20260625_add_whatsapp_secondary',
  },
  {
    up: migration_20261215_add_hr_email.up,
    down: migration_20261215_add_hr_email.down,
    name: '20261215_add_hr_email',
  },
];
