import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_contact_social_links_social_media" AS ENUM('facebook', 'instagram', 'x', 'linkedin', 'tiktok', 'youtube');
  ALTER TYPE "public"."enum_listings_listing_status" ADD VALUE 'deposit-taken' BEFORE 'sold';
  ALTER TYPE "public"."enum__listings_v_version_listing_status" ADD VALUE 'deposit-taken' BEFORE 'sold';
  CREATE TABLE "pages_blocks_listing_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Latest listings',
  	"intro" varchar,
  	"limit" numeric DEFAULT 10,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_google_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'What our clients say',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"youtube_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Talk to us',
  	"intro" varchar,
  	"form_id" uuid,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_listing_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"heading" varchar DEFAULT 'Latest listings',
  	"intro" varchar,
  	"limit" numeric DEFAULT 10,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_google_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"heading" varchar DEFAULT 'What our clients say',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"youtube_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"_path" text NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"heading" varchar DEFAULT 'Talk to us',
  	"intro" varchar,
  	"form_id" uuid,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "contact_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL,
  	"social_media" "enum_contact_social_links_social_media" NOT NULL
  );
  
  ALTER TABLE "listings" ADD COLUMN "youtube_url" varchar;
  ALTER TABLE "_listings_v" ADD COLUMN "version_youtube_url" varchar;
  ALTER TABLE "contact" ADD COLUMN "opening_hours" varchar;
  ALTER TABLE "pages_blocks_listing_row" ADD CONSTRAINT "pages_blocks_listing_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_google_reviews" ADD CONSTRAINT "pages_blocks_google_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_section" ADD CONSTRAINT "pages_blocks_contact_section_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_section" ADD CONSTRAINT "pages_blocks_contact_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_listing_row" ADD CONSTRAINT "_pages_v_blocks_listing_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_google_reviews" ADD CONSTRAINT "_pages_v_blocks_google_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_section" ADD CONSTRAINT "_pages_v_blocks_contact_section_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_section" ADD CONSTRAINT "_pages_v_blocks_contact_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_social_links" ADD CONSTRAINT "contact_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_listing_row_order_idx" ON "pages_blocks_listing_row" USING btree ("_order");
  CREATE INDEX "pages_blocks_listing_row_parent_id_idx" ON "pages_blocks_listing_row" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_listing_row_path_idx" ON "pages_blocks_listing_row" USING btree ("_path");
  CREATE INDEX "pages_blocks_google_reviews_order_idx" ON "pages_blocks_google_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_google_reviews_parent_id_idx" ON "pages_blocks_google_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_google_reviews_path_idx" ON "pages_blocks_google_reviews" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_section_order_idx" ON "pages_blocks_contact_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_section_parent_id_idx" ON "pages_blocks_contact_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_section_path_idx" ON "pages_blocks_contact_section" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_section_form_idx" ON "pages_blocks_contact_section" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_listing_row_order_idx" ON "_pages_v_blocks_listing_row" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_listing_row_parent_id_idx" ON "_pages_v_blocks_listing_row" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_listing_row_path_idx" ON "_pages_v_blocks_listing_row" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_google_reviews_order_idx" ON "_pages_v_blocks_google_reviews" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_google_reviews_parent_id_idx" ON "_pages_v_blocks_google_reviews" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_google_reviews_path_idx" ON "_pages_v_blocks_google_reviews" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_section_order_idx" ON "_pages_v_blocks_contact_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_section_parent_id_idx" ON "_pages_v_blocks_contact_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_section_path_idx" ON "_pages_v_blocks_contact_section" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_section_form_idx" ON "_pages_v_blocks_contact_section" USING btree ("form_id");
  CREATE INDEX "contact_social_links_order_idx" ON "contact_social_links" USING btree ("_order");
  CREATE INDEX "contact_social_links_parent_id_idx" ON "contact_social_links" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_listing_row" CASCADE;
  DROP TABLE "pages_blocks_google_reviews" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_contact_section" CASCADE;
  DROP TABLE "_pages_v_blocks_listing_row" CASCADE;
  DROP TABLE "_pages_v_blocks_google_reviews" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_section" CASCADE;
  DROP TABLE "contact_social_links" CASCADE;
  ALTER TABLE "listings" ALTER COLUMN "listing_status" SET DATA TYPE text;
  ALTER TABLE "listings" ALTER COLUMN "listing_status" SET DEFAULT 'for-sale'::text;
  DROP TYPE "public"."enum_listings_listing_status";
  CREATE TYPE "public"."enum_listings_listing_status" AS ENUM('for-sale', 'for-rent', 'sold', 'leased', 'off-market');
  ALTER TABLE "listings" ALTER COLUMN "listing_status" SET DEFAULT 'for-sale'::"public"."enum_listings_listing_status";
  ALTER TABLE "listings" ALTER COLUMN "listing_status" SET DATA TYPE "public"."enum_listings_listing_status" USING "listing_status"::"public"."enum_listings_listing_status";
  ALTER TABLE "_listings_v" ALTER COLUMN "version_listing_status" SET DATA TYPE text;
  ALTER TABLE "_listings_v" ALTER COLUMN "version_listing_status" SET DEFAULT 'for-sale'::text;
  DROP TYPE "public"."enum__listings_v_version_listing_status";
  CREATE TYPE "public"."enum__listings_v_version_listing_status" AS ENUM('for-sale', 'for-rent', 'sold', 'leased', 'off-market');
  ALTER TABLE "_listings_v" ALTER COLUMN "version_listing_status" SET DEFAULT 'for-sale'::"public"."enum__listings_v_version_listing_status";
  ALTER TABLE "_listings_v" ALTER COLUMN "version_listing_status" SET DATA TYPE "public"."enum__listings_v_version_listing_status" USING "version_listing_status"::"public"."enum__listings_v_version_listing_status";
  ALTER TABLE "listings" DROP COLUMN "youtube_url";
  ALTER TABLE "_listings_v" DROP COLUMN "version_youtube_url";
  ALTER TABLE "contact" DROP COLUMN "opening_hours";
  DROP TYPE "public"."enum_contact_social_links_social_media";`)
}
