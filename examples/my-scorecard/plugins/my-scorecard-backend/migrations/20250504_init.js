/**
 * @param {import('knex').Knex} knex
 */
exports.up = async function up(knex) {
  await knex.schema.createTable('scorecards', table => {
    table.string('id').primary().notNullable();
    table.string('name').notNullable();
    table.text('description').notNullable().defaultTo('');
    table.string('location').notNullable().defaultTo('Components');
    table.string('thresholds').notNullable().defaultTo('');
    table.string('plugin').notNullable().defaultTo('');
    table.boolean('enabled').notNullable().defaultTo(true);
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());
  });
};

/**
 * @param {import('knex').Knex} knex
 */
exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists('scorecards');
};
