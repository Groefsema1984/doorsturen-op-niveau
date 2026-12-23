// Laadt de vragenbank van een Op Niveau-app (Rekenen of Taal) in een vm, voor tools/oefentoets/gen.cjs.
function laad(root) { delete require.cache[require.resolve('./rek.cjs')]; process.argv[2] = root; return require('./rek.cjs'); }
module.exports = { laad };
