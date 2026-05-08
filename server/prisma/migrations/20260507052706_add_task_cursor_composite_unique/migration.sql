/*
  Warnings:

  - A unique constraint covering the columns `[createdAt,id]` on the table `Task` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Task_createdAt_id_key" ON "Task"("createdAt", "id");
