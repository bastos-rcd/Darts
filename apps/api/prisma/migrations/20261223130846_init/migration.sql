-- CreateEnum
CREATE TYPE "game_type" AS ENUM ('201', '301', '501', 'killer');

-- CreateEnum
CREATE TYPE "message_type" AS ENUM ('X01', 'KILLER');

-- CreateEnum
CREATE TYPE "message_event" AS ENUM ('low', 'high', 'turn', 'bust', 'finish', 'hit', 'attack', 'die');

-- CreateTable
CREATE TABLE "session" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "session_id" UUID NOT NULL,

    CONSTRAINT "player_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "game" (
    "id" UUID NOT NULL,
    "type" "game_type" NOT NULL DEFAULT '301',
    "date" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rank" JSONB NOT NULL DEFAULT '[]',
    "session_id" UUID NOT NULL,

    CONSTRAINT "game_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "message" (
    "id" SERIAL NOT NULL,
    "type" "message_type" NOT NULL DEFAULT 'X01',
    "event" "message_event" NOT NULL DEFAULT 'turn',
    "text" TEXT NOT NULL,

    CONSTRAINT "message_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "session_name_key" ON "session"("name");

-- CreateIndex
CREATE UNIQUE INDEX "player_session_id_name_key" ON "player"("session_id", "name");

-- CreateIndex
CREATE INDEX "game_session_id_date_idx" ON "game"("session_id", "date");

-- AddForeignKey
ALTER TABLE "player" ADD CONSTRAINT "player_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "game" ADD CONSTRAINT "game_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "session"("id") ON DELETE CASCADE ON UPDATE CASCADE;
