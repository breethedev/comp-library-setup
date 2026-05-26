module.exports = (plop) => {
  plop.setGenerator("component", {
    description: "Create a reusable component",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "What is your component name?",
      },
    ],
    actions: [
      {
        type: "add",
        // Plop will create directories for us if they do not exist
        // so it's okay to add files in nested locations.
        path: "src/components/{{dashCase name}}/{{pascalCase name}}.tsx",
        templateFile: "plop-templates/component/Component.tsx.hbs",
      },
      {
        type: "add",
        path: "src/components/{{dashCase name}}/{{pascalCase name}}.test.tsx",
        templateFile: "plop-templates/component/Component.test.tsx.hbs",
      },
      {
        type: "add",
        path: "src/components/{{dashCase name}}/{{pascalCase name}}.stories.tsx",
        templateFile: "plop-templates/component/Component.stories.tsx.hbs",
      },
      {
        type: "add",
        path: "src/components/{{dashCase name}}/{{dashCase name}}.module.css",
        templateFile: "plop-templates/component/Component.module.css.hbs",
      },
      {
        // Adds an index.ts file if it does not already exist
        type: "add",
        path: "src/components/index.ts",
        templateFile: "plop-templates/injectable-index.ts.hbs",
        // If index.ts already exists in this location, skip this action
        skipIfExists: true,
      },
      {
        // Action type 'append' injects a template into an existing file
        type: "append",
        path: "src/components/index.ts",
        // Pattern tells plop where in the file to inject the template
        pattern: `/* PLOP_INJECT_IMPORT */`,
        template: `export { {{pascalCase name}} } from './{{dashCase name}}/{{pascalCase name}}';`,
      },
    ],
  });

  plop.setGenerator("hook", {
    description: "Create a hook",
    prompts: [
      {
        type: "input",
        name: "name",
        message:
          "What is your hook name? Ex. 'MusicPlayer' becomes 'useMusicPlayer'",
      },
    ],
    actions: [
      {
        type: "add",
        // Plop will create directories for us if they do not exist
        // so it's okay to add files in nested locations.
        path: "src/hooks/{{dashCase name}}/use{{pascalCase name}}.tsx",
        templateFile: "plop-templates/hook/Hook.tsx.hbs",
      },
      {
        type: "add",
        path: "src/hooks/{{dashCase name}}/use{{pascalCase name}}.test.tsx",
        templateFile: "plop-templates/hook/Hook.test.tsx.hbs",
      },
      {
        // Adds an index.ts file if it does not already exist
        type: "add",
        path: "src/hooks/index.ts",
        templateFile: "plop-templates/injectable-index.ts.hbs",
        // If index.ts already exists in this location, skip this action
        skipIfExists: true,
      },
      {
        // Action type 'append' injects a template into an existing file
        type: "append",
        path: "src/hooks/index.ts",
        // Pattern tells plop where in the file to inject the template
        pattern: `/* PLOP_INJECT_IMPORT */`,
        template: `export { use{{pascalCase name}} } from './{{dashCase name}}/use{{pascalCase name}}';`,
      },
    ],
  });

  plop.setGenerator("provider", {
    description: "Create a provider",
    prompts: [
      {
        type: "input",
        name: "name",
        message:
          "What is your provider name? Ex. 'MusicPlayer' becomes 'MusicPlayerProvider'",
      },
    ],
    actions: [
      {
        type: "add",
        // Plop will create directories for us if they do not exist
        // so it's okay to add files in nested locations.
        path: "src/providers/{{pascalCase name}}Provider.tsx",
        templateFile: "plop-templates/provider/Provider.tsx.hbs",
      },
      {
        // Adds an index.ts file if it does not already exist
        type: "add",
        path: "src/providers/index.ts",
        templateFile: "plop-templates/injectable-index.ts.hbs",
        // If index.ts already exists in this location, skip this action
        skipIfExists: true,
      },
      {
        // Action type 'append' injects a template into an existing file
        type: "append",
        path: "src/providers/index.ts",
        // Pattern tells plop where in the file to inject the template
        pattern: `/* PLOP_INJECT_IMPORT */`,
        template: `export { {{pascalCase name}}Provider } from './{{pascalCase name}}Provider';`,
      },
    ],
  });

  plop.setPartial("curlyOpen", "{");
  plop.setPartial("curlyClose", "}");
};
