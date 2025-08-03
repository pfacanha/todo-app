// Import the framework and instantiate it
import Fastify, { FastifyRequest, FastifyReply } from "fastify";
import cors from "@fastify/cors";
import sequelize from "./lib/sequelize";
import Assignment from "./db/model";

const fastify = Fastify({
  logger: true,
});

console.log("🟡 Syncing models...");
await sequelize.sync({ alter: true });

// Activate cors policy
await fastify.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // apply routes available
});

// Declare a route
fastify.get(
  "/",
  async function handler(request: FastifyRequest, reply: FastifyReply) {
    // get all assignments from database
    const assignments = await Assignment.findAll();
    reply.send(assignments);
  }
);
fastify.get(
  "/:id/assignment",
  async function handler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    // get single assignment from the database
    const id = parseInt(request.params.id);

    const assignment = await Assignment.findByPk(id);

    reply.code(200).send(assignment);
  }
);

fastify.post(
  "/create",
  async function handler(
    request: FastifyRequest<{ Body: { task: string } }>,
    reply: FastifyReply
  ) {
    const { task } = request.body;

    const assignment = await Assignment.create({
      task,
      isCompleted: false,
    });

    reply.send(assignment);
  }
);
fastify.put(
  "/:id/update",
  async function handler(
    request: FastifyRequest<{ Body: { task: string }; Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const { task } = request.body;
    const { id } = request.params;

    const assignment = await Assignment.findByPk(id);

    // Change everyone without a last name to "Doe"
    await Assignment.update(
      { task },
      {
        where: {
          id,
        },
      }
    );

    reply.code(204).send({ message: "assignment updated sucessfully!" });
  }
);

fastify.delete(
  "/:id/delete",
  async function handler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const id = parseInt(request.params.id);

    await Assignment.destroy({
      where: { id },
    });

    reply.code(204).send({ message: "assignment deleted sucessfully!" });
  }
);

// Run the server!
(async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log("Server listening on http://localhost:3000");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
})();
