# TREE

```text
├── assets/
│   ├── branding/
│   │   ├── png/
│   │   │   ├── [logo.png](./assets/branding/png/logo.png)
│   │   │   └── [og.png](./assets/branding/png/og.png)
│   │   └── svg/
│   │   │   ├── [logo.svg](./assets/branding/svg/logo.svg)
│   │   │   └── [og.svg](./assets/branding/svg/og.svg)
│   ├── [svg-to-png.sh](./assets/svg-to-png.sh)
│   └── [sync-assets.sh](./assets/sync-assets.sh)
├── docs/
│   ├── [00-overview.md](./docs/00-overview.md)
│   ├── [01-requirements.md](./docs/01-requirements.md)
│   ├── [02-features.md](./docs/02-features.md)
│   ├── [03-user-stories.md](./docs/03-user-stories.md)
│   ├── [04-architecture.md](./docs/04-architecture.md)
│   ├── [05-data-model.md](./docs/05-data-model.md)
│   ├── [06-api-specification.md](./docs/06-api-specification.md)
│   ├── [07-ui-ux-design.md](./docs/07-ui-ux-design.md)
│   ├── [08-tech-stack.md](./docs/08-tech-stack.md)
│   ├── [09-testing-strategy.md](./docs/09-testing-strategy.md)
│   ├── [10-implementation-plan.md](./docs/10-implementation-plan.md)
│   ├── [11-deployment.md](./docs/11-deployment.md)
│   ├── [12-operations.md](./docs/12-operations.md)
│   ├── [architecture.md](./docs/architecture.md)
│   ├── [operations.md](./docs/operations.md)
│   └── [README.md](./docs/README.md)
├── examples/
│   ├── ci/
│   │   ├── github-actions/
│   │   │   ├── js/
│   │   │   │   ├── [ci-bun.yaml](./examples/ci/github-actions/js/ci-bun.yaml)
│   │   │   │   ├── [ci-deno.yaml](./examples/ci/github-actions/js/ci-deno.yaml)
│   │   │   │   └── [ci-node.yaml](./examples/ci/github-actions/js/ci-node.yaml)
│   │   │   ├── [ci-go.yaml](./examples/ci/github-actions/ci-go.yaml)
│   │   │   ├── [ci-python.yaml](./examples/ci/github-actions/ci-python.yaml)
│   │   │   └── [ci-rust.yaml](./examples/ci/github-actions/ci-rust.yaml)
│   │   ├── jenkins/
│   │   │   ├── js/
│   │   │   │   ├── [bun.jenkinsfile](./examples/ci/jenkins/js/bun.jenkinsfile)
│   │   │   │   ├── [deno.jenkinsfile](./examples/ci/jenkins/js/deno.jenkinsfile)
│   │   │   │   └── [node.jenkinsfile](./examples/ci/jenkins/js/node.jenkinsfile)
│   │   │   ├── [go.jenkinsfile](./examples/ci/jenkins/go.jenkinsfile)
│   │   │   ├── [python.jenkinsfile](./examples/ci/jenkins/python.jenkinsfile)
│   │   │   └── [rust.jenkinsfile](./examples/ci/jenkins/rust.jenkinsfile)
│   │   └── [README.md](./examples/ci/README.md)
│   ├── docker/
│   │   ├── compose/
│   │   │   ├── aws/
│   │   │   │   ├── localstack/
│   │   │   │   │   ├── [docker-compose.yaml](./examples/docker/compose/aws/localstack/docker-compose.yaml)
│   │   │   │   │   └── [Makefile](./examples/docker/compose/aws/localstack/Makefile)
│   │   │   │   └── [README.md](./examples/docker/compose/aws/README.md)
│   │   │   ├── databases/
│   │   │   │   ├── cache/
│   │   │   │   │   ├── memcached/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/cache/memcached/docker-compose.yaml)
│   │   │   │   │   └── redis/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/cache/redis/docker-compose.yaml)
│   │   │   │   ├── columns/
│   │   │   │   │   ├── apache-cassandra/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/columns/apache-cassandra/docker-compose.yaml)
│   │   │   │   │   └── apache-hbase/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/columns/apache-hbase/docker-compose.yaml)
│   │   │   │   ├── documental/
│   │   │   │   │   ├── couchbase/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/documental/couchbase/docker-compose.yaml)
│   │   │   │   │   ├── couchdb/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/documental/couchdb/docker-compose.yaml)
│   │   │   │   │   └── mongodb/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/documental/mongodb/docker-compose.yaml)
│   │   │   │   ├── relational/
│   │   │   │   │   ├── cockroachdb/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/relational/cockroachdb/docker-compose.yaml)
│   │   │   │   │   ├── mariadb/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/relational/mariadb/docker-compose.yaml)
│   │   │   │   │   ├── mysql/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/relational/mysql/docker-compose.yaml)
│   │   │   │   │   ├── postgresql/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/relational/postgresql/docker-compose.yaml)
│   │   │   │   │   └── sqlite/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/relational/sqlite/docker-compose.yaml)
│   │   │   │   ├── search/
│   │   │   │   │   ├── elasticsearch/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/search/elasticsearch/docker-compose.yaml)
│   │   │   │   │   └── opensearch/
│   │   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/databases/search/opensearch/docker-compose.yaml)
│   │   │   │   └── [README.md](./examples/docker/compose/databases/README.md)
│   │   │   ├── messages/
│   │   │   │   ├── activemq/
│   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/messages/activemq/docker-compose.yaml)
│   │   │   │   ├── aws-sqs/
│   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/messages/aws-sqs/docker-compose.yaml)
│   │   │   │   ├── kafka/
│   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/messages/kafka/docker-compose.yaml)
│   │   │   │   ├── nats/
│   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/messages/nats/docker-compose.yaml)
│   │   │   │   ├── rabbitmq/
│   │   │   │   │   └── [docker-compose.yaml](./examples/docker/compose/messages/rabbitmq/docker-compose.yaml)
│   │   │   │   └── [README.md](./examples/docker/compose/messages/README.md)
│   │   │   └── secrets/
│   │   │   │   └── vault/
│   │   │   │       └── [docker-compose.yaml](./examples/docker/compose/secrets/vault/docker-compose.yaml)
│   │   └── file/
│   │   │   ├── languages/
│   │   │       ├── go/
│   │   │       │   ├── backend/
│   │   │       │   │   └── gin/
│   │   │       │   │   │   └── [Dockerfile](./examples/docker/file/languages/go/backend/gin/Dockerfile)
│   │   │       │   └── [Dockerfile](./examples/docker/file/languages/go/Dockerfile)
│   │   │       ├── java/
│   │   │       │   ├── backend/
│   │   │       │   │   └── spring/
│   │   │       │   │   │   └── [Dockerfile](./examples/docker/file/languages/java/backend/spring/Dockerfile)
│   │   │       │   └── [Dockerfile](./examples/docker/file/languages/java/Dockerfile)
│   │   │       ├── javascript/
│   │   │       │   ├── frontend/
│   │   │       │   │   ├── client/
│   │   │       │   │   │   ├── angular/
│   │   │       │   │   │   │   └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/client/angular/Dockerfile)
│   │   │       │   │   │   ├── react.js/
│   │   │       │   │   │   │   └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/client/react.js/Dockerfile)
│   │   │       │   │   │   ├── solid.js/
│   │   │       │   │   │   │   └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/client/solid.js/Dockerfile)
│   │   │       │   │   │   ├── svelte.js/
│   │   │       │   │   │   │   └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/client/svelte.js/Dockerfile)
│   │   │       │   │   │   └── vue.js/
│   │   │       │   │   │   │   └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/client/vue.js/Dockerfile)
│   │   │       │   │   └── meta/
│   │   │       │   │   │   ├── angular.ssr/
│   │   │       │   │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/meta/angular.ssr/Dockerfile)
│   │   │       │   │   │   ├── next.js/
│   │   │       │   │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/meta/next.js/Dockerfile)
│   │   │       │   │   │   ├── nuxt.js/
│   │   │       │   │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/meta/nuxt.js/Dockerfile)
│   │   │       │   │   │   ├── solid.start/
│   │   │       │   │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/meta/solid.start/Dockerfile)
│   │   │       │   │   │   └── svelte.kit/
│   │   │       │   │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/frontend/meta/svelte.kit/Dockerfile)
│   │   │       │   └── runtimes/
│   │   │       │   │   ├── bun/
│   │   │       │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/runtimes/bun/Dockerfile)
│   │   │       │   │   ├── deno/
│   │   │       │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/runtimes/deno/Dockerfile)
│   │   │       │   │   └── node/
│   │   │       │   │       └── [Dockerfile](./examples/docker/file/languages/javascript/runtimes/node/Dockerfile)
│   │   │       ├── python/
│   │   │       │   ├── backend/
│   │   │       │   │   ├── django/
│   │   │       │   │   │   └── [Dockerfile](./examples/docker/file/languages/python/backend/django/Dockerfile)
│   │   │       │   │   ├── fastapi/
│   │   │       │   │   │   └── [Dockerfile](./examples/docker/file/languages/python/backend/fastapi/Dockerfile)
│   │   │       │   │   └── flask/
│   │   │       │   │   │   └── [Dockerfile](./examples/docker/file/languages/python/backend/flask/Dockerfile)
│   │   │       │   └── [Dockerfile](./examples/docker/file/languages/python/Dockerfile)
│   │   │       └── rust/
│   │   │       │   └── [Dockerfile](./examples/docker/file/languages/rust/Dockerfile)
│   │   │   └── server/
│   │   │       ├── apache-http-server/
│   │   │           ├── [Dockerfile](./examples/docker/file/server/apache-http-server/Dockerfile)
│   │   │           └── [httpd.conf](./examples/docker/file/server/apache-http-server/httpd.conf)
│   │   │       ├── haproxy/
│   │   │           ├── [Dockerfile](./examples/docker/file/server/haproxy/Dockerfile)
│   │   │           └── [haproxy.cfg](./examples/docker/file/server/haproxy/haproxy.cfg)
│   │   │       ├── nginx/
│   │   │           ├── [Dockerfile](./examples/docker/file/server/nginx/Dockerfile)
│   │   │           └── [nginx.conf](./examples/docker/file/server/nginx/nginx.conf)
│   │   │       └── pocket-base/
│   │   │           └── [Dockerfile](./examples/docker/file/server/pocket-base/Dockerfile)
│   └── [TREE.md](./examples/TREE.md)
├── images/
│   ├── png/
│   │   ├── [app.png](./images/png/app.png)
│   │   └── [cover.png](./images/png/cover.png)
│   └── svg/
│   │   ├── maps/
│   │       ├── hexagon/
│   │       │   ├── africa/
│   │       │   │   ├── [algeria.svg](./images/svg/maps/hexagon/africa/algeria.svg)
│   │       │   │   ├── [angola.svg](./images/svg/maps/hexagon/africa/angola.svg)
│   │       │   │   ├── [benin.svg](./images/svg/maps/hexagon/africa/benin.svg)
│   │       │   │   ├── [botswana.svg](./images/svg/maps/hexagon/africa/botswana.svg)
│   │       │   │   ├── [burkina-faso.svg](./images/svg/maps/hexagon/africa/burkina-faso.svg)
│   │       │   │   ├── [burundi.svg](./images/svg/maps/hexagon/africa/burundi.svg)
│   │       │   │   ├── [cabo-verde.svg](./images/svg/maps/hexagon/africa/cabo-verde.svg)
│   │       │   │   ├── [cameroon.svg](./images/svg/maps/hexagon/africa/cameroon.svg)
│   │       │   │   ├── [central-african-republic.svg](./images/svg/maps/hexagon/africa/central-african-republic.svg)
│   │       │   │   ├── [chad.svg](./images/svg/maps/hexagon/africa/chad.svg)
│   │       │   │   ├── [comoros.svg](./images/svg/maps/hexagon/africa/comoros.svg)
│   │       │   │   ├── [congo.svg](./images/svg/maps/hexagon/africa/congo.svg)
│   │       │   │   ├── [cote-divoire.svg](./images/svg/maps/hexagon/africa/cote-divoire.svg)
│   │       │   │   ├── [democratic-republic-of-the-congo.svg](./images/svg/maps/hexagon/africa/democratic-republic-of-the-congo.svg)
│   │       │   │   ├── [djibouti.svg](./images/svg/maps/hexagon/africa/djibouti.svg)
│   │       │   │   ├── [egypt.svg](./images/svg/maps/hexagon/africa/egypt.svg)
│   │       │   │   ├── [equatorial-guinea.svg](./images/svg/maps/hexagon/africa/equatorial-guinea.svg)
│   │       │   │   ├── [eritrea.svg](./images/svg/maps/hexagon/africa/eritrea.svg)
│   │       │   │   ├── [eswatini.svg](./images/svg/maps/hexagon/africa/eswatini.svg)
│   │       │   │   ├── [ethiopia.svg](./images/svg/maps/hexagon/africa/ethiopia.svg)
│   │       │   │   ├── [gabon.svg](./images/svg/maps/hexagon/africa/gabon.svg)
│   │       │   │   ├── [gambia.svg](./images/svg/maps/hexagon/africa/gambia.svg)
│   │       │   │   ├── [ghana.svg](./images/svg/maps/hexagon/africa/ghana.svg)
│   │       │   │   ├── [guinea-bissau.svg](./images/svg/maps/hexagon/africa/guinea-bissau.svg)
│   │       │   │   ├── [guinea.svg](./images/svg/maps/hexagon/africa/guinea.svg)
│   │       │   │   ├── [kenya.svg](./images/svg/maps/hexagon/africa/kenya.svg)
│   │       │   │   ├── [lesotho.svg](./images/svg/maps/hexagon/africa/lesotho.svg)
│   │       │   │   ├── [liberia.svg](./images/svg/maps/hexagon/africa/liberia.svg)
│   │       │   │   ├── [libya.svg](./images/svg/maps/hexagon/africa/libya.svg)
│   │       │   │   ├── [madagascar.svg](./images/svg/maps/hexagon/africa/madagascar.svg)
│   │       │   │   ├── [malawi.svg](./images/svg/maps/hexagon/africa/malawi.svg)
│   │       │   │   ├── [mali.svg](./images/svg/maps/hexagon/africa/mali.svg)
│   │       │   │   ├── [mauritania.svg](./images/svg/maps/hexagon/africa/mauritania.svg)
│   │       │   │   ├── [mauritius.svg](./images/svg/maps/hexagon/africa/mauritius.svg)
│   │       │   │   ├── [morocco.svg](./images/svg/maps/hexagon/africa/morocco.svg)
│   │       │   │   ├── [mozambique.svg](./images/svg/maps/hexagon/africa/mozambique.svg)
│   │       │   │   ├── [namibia.svg](./images/svg/maps/hexagon/africa/namibia.svg)
│   │       │   │   ├── [niger.svg](./images/svg/maps/hexagon/africa/niger.svg)
│   │       │   │   ├── [nigeria.svg](./images/svg/maps/hexagon/africa/nigeria.svg)
│   │       │   │   ├── [rwanda.svg](./images/svg/maps/hexagon/africa/rwanda.svg)
│   │       │   │   ├── [sao-tome-and-principe.svg](./images/svg/maps/hexagon/africa/sao-tome-and-principe.svg)
│   │       │   │   ├── [senegal.svg](./images/svg/maps/hexagon/africa/senegal.svg)
│   │       │   │   ├── [seychelles.svg](./images/svg/maps/hexagon/africa/seychelles.svg)
│   │       │   │   ├── [sierra-leone.svg](./images/svg/maps/hexagon/africa/sierra-leone.svg)
│   │       │   │   ├── [somalia.svg](./images/svg/maps/hexagon/africa/somalia.svg)
│   │       │   │   ├── [south-africa.svg](./images/svg/maps/hexagon/africa/south-africa.svg)
│   │       │   │   ├── [south-sudan.svg](./images/svg/maps/hexagon/africa/south-sudan.svg)
│   │       │   │   ├── [sudan.svg](./images/svg/maps/hexagon/africa/sudan.svg)
│   │       │   │   ├── [tanzania.svg](./images/svg/maps/hexagon/africa/tanzania.svg)
│   │       │   │   ├── [togo.svg](./images/svg/maps/hexagon/africa/togo.svg)
│   │       │   │   ├── [tunisia.svg](./images/svg/maps/hexagon/africa/tunisia.svg)
│   │       │   │   ├── [uganda.svg](./images/svg/maps/hexagon/africa/uganda.svg)
│   │       │   │   ├── [zambia.svg](./images/svg/maps/hexagon/africa/zambia.svg)
│   │       │   │   └── [zimbabwe.svg](./images/svg/maps/hexagon/africa/zimbabwe.svg)
│   │       │   ├── america/
│   │       │   │   ├── [antigua-and-barbuda.svg](./images/svg/maps/hexagon/america/antigua-and-barbuda.svg)
│   │       │   │   ├── [argentina.svg](./images/svg/maps/hexagon/america/argentina.svg)
│   │       │   │   ├── [bahamas.svg](./images/svg/maps/hexagon/america/bahamas.svg)
│   │       │   │   ├── [barbados.svg](./images/svg/maps/hexagon/america/barbados.svg)
│   │       │   │   ├── [belize.svg](./images/svg/maps/hexagon/america/belize.svg)
│   │       │   │   ├── [bolivia.svg](./images/svg/maps/hexagon/america/bolivia.svg)
│   │       │   │   ├── [brazil.svg](./images/svg/maps/hexagon/america/brazil.svg)
│   │       │   │   ├── [canada.svg](./images/svg/maps/hexagon/america/canada.svg)
│   │       │   │   ├── [chile.svg](./images/svg/maps/hexagon/america/chile.svg)
│   │       │   │   ├── [colombia.svg](./images/svg/maps/hexagon/america/colombia.svg)
│   │       │   │   ├── [costa-rica.svg](./images/svg/maps/hexagon/america/costa-rica.svg)
│   │       │   │   ├── [cuba.svg](./images/svg/maps/hexagon/america/cuba.svg)
│   │       │   │   ├── [dominica.svg](./images/svg/maps/hexagon/america/dominica.svg)
│   │       │   │   ├── [dominican-republic.svg](./images/svg/maps/hexagon/america/dominican-republic.svg)
│   │       │   │   ├── [ecuador.svg](./images/svg/maps/hexagon/america/ecuador.svg)
│   │       │   │   ├── [el-salvador.svg](./images/svg/maps/hexagon/america/el-salvador.svg)
│   │       │   │   ├── [grenada.svg](./images/svg/maps/hexagon/america/grenada.svg)
│   │       │   │   ├── [guatemala.svg](./images/svg/maps/hexagon/america/guatemala.svg)
│   │       │   │   ├── [guyana.svg](./images/svg/maps/hexagon/america/guyana.svg)
│   │       │   │   ├── [haiti.svg](./images/svg/maps/hexagon/america/haiti.svg)
│   │       │   │   ├── [honduras.svg](./images/svg/maps/hexagon/america/honduras.svg)
│   │       │   │   ├── [jamaica.svg](./images/svg/maps/hexagon/america/jamaica.svg)
│   │       │   │   ├── [mexico.svg](./images/svg/maps/hexagon/america/mexico.svg)
│   │       │   │   ├── [nicaragua.svg](./images/svg/maps/hexagon/america/nicaragua.svg)
│   │       │   │   ├── [panama.svg](./images/svg/maps/hexagon/america/panama.svg)
│   │       │   │   ├── [paraguay.svg](./images/svg/maps/hexagon/america/paraguay.svg)
│   │       │   │   ├── [peru.svg](./images/svg/maps/hexagon/america/peru.svg)
│   │       │   │   ├── [saint-kitts-and-nevis.svg](./images/svg/maps/hexagon/america/saint-kitts-and-nevis.svg)
│   │       │   │   ├── [saint-lucia.svg](./images/svg/maps/hexagon/america/saint-lucia.svg)
│   │       │   │   ├── [saint-vincent-and-the-grenadines.svg](./images/svg/maps/hexagon/america/saint-vincent-and-the-grenadines.svg)
│   │       │   │   ├── [suriname.svg](./images/svg/maps/hexagon/america/suriname.svg)
│   │       │   │   ├── [trinidad-and-tobago.svg](./images/svg/maps/hexagon/america/trinidad-and-tobago.svg)
│   │       │   │   ├── [united-states.svg](./images/svg/maps/hexagon/america/united-states.svg)
│   │       │   │   ├── [uruguay.svg](./images/svg/maps/hexagon/america/uruguay.svg)
│   │       │   │   └── [venezuela.svg](./images/svg/maps/hexagon/america/venezuela.svg)
│   │       │   ├── asia/
│   │       │   │   ├── [afghanistan.svg](./images/svg/maps/hexagon/asia/afghanistan.svg)
│   │       │   │   ├── [armenia.svg](./images/svg/maps/hexagon/asia/armenia.svg)
│   │       │   │   ├── [azerbaijan.svg](./images/svg/maps/hexagon/asia/azerbaijan.svg)
│   │       │   │   ├── [bahrain.svg](./images/svg/maps/hexagon/asia/bahrain.svg)
│   │       │   │   ├── [bangladesh.svg](./images/svg/maps/hexagon/asia/bangladesh.svg)
│   │       │   │   ├── [bhutan.svg](./images/svg/maps/hexagon/asia/bhutan.svg)
│   │       │   │   ├── [brunei.svg](./images/svg/maps/hexagon/asia/brunei.svg)
│   │       │   │   ├── [cambodia.svg](./images/svg/maps/hexagon/asia/cambodia.svg)
│   │       │   │   ├── [china.svg](./images/svg/maps/hexagon/asia/china.svg)
│   │       │   │   ├── [cyprus.svg](./images/svg/maps/hexagon/asia/cyprus.svg)
│   │       │   │   ├── [georgia.svg](./images/svg/maps/hexagon/asia/georgia.svg)
│   │       │   │   ├── [india.svg](./images/svg/maps/hexagon/asia/india.svg)
│   │       │   │   ├── [indonesia.svg](./images/svg/maps/hexagon/asia/indonesia.svg)
│   │       │   │   ├── [iran.svg](./images/svg/maps/hexagon/asia/iran.svg)
│   │       │   │   ├── [iraq.svg](./images/svg/maps/hexagon/asia/iraq.svg)
│   │       │   │   ├── [israel.svg](./images/svg/maps/hexagon/asia/israel.svg)
│   │       │   │   ├── [japan.svg](./images/svg/maps/hexagon/asia/japan.svg)
│   │       │   │   ├── [jordan.svg](./images/svg/maps/hexagon/asia/jordan.svg)
│   │       │   │   ├── [kazakhstan.svg](./images/svg/maps/hexagon/asia/kazakhstan.svg)
│   │       │   │   ├── [kuwait.svg](./images/svg/maps/hexagon/asia/kuwait.svg)
│   │       │   │   ├── [kyrgyzstan.svg](./images/svg/maps/hexagon/asia/kyrgyzstan.svg)
│   │       │   │   ├── [laos.svg](./images/svg/maps/hexagon/asia/laos.svg)
│   │       │   │   ├── [lebanon.svg](./images/svg/maps/hexagon/asia/lebanon.svg)
│   │       │   │   ├── [malaysia.svg](./images/svg/maps/hexagon/asia/malaysia.svg)
│   │       │   │   ├── [maldives.svg](./images/svg/maps/hexagon/asia/maldives.svg)
│   │       │   │   ├── [mongolia.svg](./images/svg/maps/hexagon/asia/mongolia.svg)
│   │       │   │   ├── [myanmar.svg](./images/svg/maps/hexagon/asia/myanmar.svg)
│   │       │   │   ├── [nepal.svg](./images/svg/maps/hexagon/asia/nepal.svg)
│   │       │   │   ├── [north-korea.svg](./images/svg/maps/hexagon/asia/north-korea.svg)
│   │       │   │   ├── [oman.svg](./images/svg/maps/hexagon/asia/oman.svg)
│   │       │   │   ├── [pakistan.svg](./images/svg/maps/hexagon/asia/pakistan.svg)
│   │       │   │   ├── [palestine.svg](./images/svg/maps/hexagon/asia/palestine.svg)
│   │       │   │   ├── [philippines.svg](./images/svg/maps/hexagon/asia/philippines.svg)
│   │       │   │   ├── [qatar.svg](./images/svg/maps/hexagon/asia/qatar.svg)
│   │       │   │   ├── [saudi-arabia.svg](./images/svg/maps/hexagon/asia/saudi-arabia.svg)
│   │       │   │   ├── [singapore.svg](./images/svg/maps/hexagon/asia/singapore.svg)
│   │       │   │   ├── [south-korea.svg](./images/svg/maps/hexagon/asia/south-korea.svg)
│   │       │   │   ├── [sri-lanka.svg](./images/svg/maps/hexagon/asia/sri-lanka.svg)
│   │       │   │   ├── [syria.svg](./images/svg/maps/hexagon/asia/syria.svg)
│   │       │   │   ├── [tajikistan.svg](./images/svg/maps/hexagon/asia/tajikistan.svg)
│   │       │   │   ├── [thailand.svg](./images/svg/maps/hexagon/asia/thailand.svg)
│   │       │   │   ├── [timor-leste.svg](./images/svg/maps/hexagon/asia/timor-leste.svg)
│   │       │   │   ├── [turkey.svg](./images/svg/maps/hexagon/asia/turkey.svg)
│   │       │   │   ├── [turkmenistan.svg](./images/svg/maps/hexagon/asia/turkmenistan.svg)
│   │       │   │   ├── [united-arab-emirates.svg](./images/svg/maps/hexagon/asia/united-arab-emirates.svg)
│   │       │   │   ├── [uzbekistan.svg](./images/svg/maps/hexagon/asia/uzbekistan.svg)
│   │       │   │   ├── [vietnam.svg](./images/svg/maps/hexagon/asia/vietnam.svg)
│   │       │   │   └── [yemen.svg](./images/svg/maps/hexagon/asia/yemen.svg)
│   │       │   ├── europe/
│   │       │   │   ├── [albania.svg](./images/svg/maps/hexagon/europe/albania.svg)
│   │       │   │   ├── [andorra.svg](./images/svg/maps/hexagon/europe/andorra.svg)
│   │       │   │   ├── [austria.svg](./images/svg/maps/hexagon/europe/austria.svg)
│   │       │   │   ├── [belarus.svg](./images/svg/maps/hexagon/europe/belarus.svg)
│   │       │   │   ├── [belgium.svg](./images/svg/maps/hexagon/europe/belgium.svg)
│   │       │   │   ├── [bosnia-and-herzegovina.svg](./images/svg/maps/hexagon/europe/bosnia-and-herzegovina.svg)
│   │       │   │   ├── [bulgaria.svg](./images/svg/maps/hexagon/europe/bulgaria.svg)
│   │       │   │   ├── [croatia.svg](./images/svg/maps/hexagon/europe/croatia.svg)
│   │       │   │   ├── [czechia.svg](./images/svg/maps/hexagon/europe/czechia.svg)
│   │       │   │   ├── [denmark.svg](./images/svg/maps/hexagon/europe/denmark.svg)
│   │       │   │   ├── [estonia.svg](./images/svg/maps/hexagon/europe/estonia.svg)
│   │       │   │   ├── [finland.svg](./images/svg/maps/hexagon/europe/finland.svg)
│   │       │   │   ├── [france.svg](./images/svg/maps/hexagon/europe/france.svg)
│   │       │   │   ├── [germany.svg](./images/svg/maps/hexagon/europe/germany.svg)
│   │       │   │   ├── [greece.svg](./images/svg/maps/hexagon/europe/greece.svg)
│   │       │   │   ├── [hungary.svg](./images/svg/maps/hexagon/europe/hungary.svg)
│   │       │   │   ├── [iceland.svg](./images/svg/maps/hexagon/europe/iceland.svg)
│   │       │   │   ├── [ireland.svg](./images/svg/maps/hexagon/europe/ireland.svg)
│   │       │   │   ├── [italy.svg](./images/svg/maps/hexagon/europe/italy.svg)
│   │       │   │   ├── [latvia.svg](./images/svg/maps/hexagon/europe/latvia.svg)
│   │       │   │   ├── [liechtenstein.svg](./images/svg/maps/hexagon/europe/liechtenstein.svg)
│   │       │   │   ├── [lithuania.svg](./images/svg/maps/hexagon/europe/lithuania.svg)
│   │       │   │   ├── [luxembourg.svg](./images/svg/maps/hexagon/europe/luxembourg.svg)
│   │       │   │   ├── [malta.svg](./images/svg/maps/hexagon/europe/malta.svg)
│   │       │   │   ├── [moldova.svg](./images/svg/maps/hexagon/europe/moldova.svg)
│   │       │   │   ├── [monaco.svg](./images/svg/maps/hexagon/europe/monaco.svg)
│   │       │   │   ├── [montenegro.svg](./images/svg/maps/hexagon/europe/montenegro.svg)
│   │       │   │   ├── [netherlands.svg](./images/svg/maps/hexagon/europe/netherlands.svg)
│   │       │   │   ├── [north-macedonia.svg](./images/svg/maps/hexagon/europe/north-macedonia.svg)
│   │       │   │   ├── [norway.svg](./images/svg/maps/hexagon/europe/norway.svg)
│   │       │   │   ├── [poland.svg](./images/svg/maps/hexagon/europe/poland.svg)
│   │       │   │   ├── [portugal.svg](./images/svg/maps/hexagon/europe/portugal.svg)
│   │       │   │   ├── [romania.svg](./images/svg/maps/hexagon/europe/romania.svg)
│   │       │   │   ├── [russia.svg](./images/svg/maps/hexagon/europe/russia.svg)
│   │       │   │   ├── [san-marino.svg](./images/svg/maps/hexagon/europe/san-marino.svg)
│   │       │   │   ├── [serbia.svg](./images/svg/maps/hexagon/europe/serbia.svg)
│   │       │   │   ├── [slovakia.svg](./images/svg/maps/hexagon/europe/slovakia.svg)
│   │       │   │   ├── [slovenia.svg](./images/svg/maps/hexagon/europe/slovenia.svg)
│   │       │   │   ├── [spain.svg](./images/svg/maps/hexagon/europe/spain.svg)
│   │       │   │   ├── [sweden.svg](./images/svg/maps/hexagon/europe/sweden.svg)
│   │       │   │   ├── [switzerland.svg](./images/svg/maps/hexagon/europe/switzerland.svg)
│   │       │   │   ├── [ukraine.svg](./images/svg/maps/hexagon/europe/ukraine.svg)
│   │       │   │   ├── [united-kingdom.svg](./images/svg/maps/hexagon/europe/united-kingdom.svg)
│   │       │   │   └── [vatican-city.svg](./images/svg/maps/hexagon/europe/vatican-city.svg)
│   │       │   └── oceania/
│   │       │   │   ├── [australia.svg](./images/svg/maps/hexagon/oceania/australia.svg)
│   │       │   │   ├── [fiji.svg](./images/svg/maps/hexagon/oceania/fiji.svg)
│   │       │   │   ├── [kiribati.svg](./images/svg/maps/hexagon/oceania/kiribati.svg)
│   │       │   │   ├── [marshall-islands.svg](./images/svg/maps/hexagon/oceania/marshall-islands.svg)
│   │       │   │   ├── [micronesia.svg](./images/svg/maps/hexagon/oceania/micronesia.svg)
│   │       │   │   ├── [nauru.svg](./images/svg/maps/hexagon/oceania/nauru.svg)
│   │       │   │   ├── [new-zealand.svg](./images/svg/maps/hexagon/oceania/new-zealand.svg)
│   │       │   │   ├── [palau.svg](./images/svg/maps/hexagon/oceania/palau.svg)
│   │       │   │   ├── [papua-new-guinea.svg](./images/svg/maps/hexagon/oceania/papua-new-guinea.svg)
│   │       │   │   ├── [samoa.svg](./images/svg/maps/hexagon/oceania/samoa.svg)
│   │       │   │   ├── [solomon-islands.svg](./images/svg/maps/hexagon/oceania/solomon-islands.svg)
│   │       │   │   ├── [tonga.svg](./images/svg/maps/hexagon/oceania/tonga.svg)
│   │       │   │   ├── [tuvalu.svg](./images/svg/maps/hexagon/oceania/tuvalu.svg)
│   │       │   │   └── [vanuatu.svg](./images/svg/maps/hexagon/oceania/vanuatu.svg)
│   │       ├── [countries.json](./images/svg/maps/countries.json)
│   │       └── [README.md](./images/svg/maps/README.md)
│   │   └── [graph.svg](./images/svg/graph.svg)
├── packages/
│   ├── landing/
│   │   ├── docs/
│   │   │   ├── 00-overview/
│   │   │   │   └── [README.md](./packages/landing/docs/00-overview/README.md)
│   │   │   ├── 01-requirements/
│   │   │   │   ├── [functional-requirements.md](./packages/landing/docs/01-requirements/functional-requirements.md)
│   │   │   │   ├── [non-functional-requirements.md](./packages/landing/docs/01-requirements/non-functional-requirements.md)
│   │   │   │   └── [README.md](./packages/landing/docs/01-requirements/README.md)
│   │   │   ├── 02-features/
│   │   │   │   └── [README.md](./packages/landing/docs/02-features/README.md)
│   │   │   ├── 03-user-stories/
│   │   │   │   └── [README.md](./packages/landing/docs/03-user-stories/README.md)
│   │   │   ├── 04-architecture/
│   │   │   │   └── [README.md](./packages/landing/docs/04-architecture/README.md)
│   │   │   ├── 05-data-model/
│   │   │   │   └── [README.md](./packages/landing/docs/05-data-model/README.md)
│   │   │   ├── 06-api-specification/
│   │   │   │   └── [README.md](./packages/landing/docs/06-api-specification/README.md)
│   │   │   ├── 07-ui-ux-design/
│   │   │   │   ├── brand/
│   │   │   │   │   ├── images/
│   │   │   │   │   │   ├── [logo-mark-dark.png](./packages/landing/docs/07-ui-ux-design/brand/images/logo-mark-dark.png)
│   │   │   │   │   │   ├── [logo-mark-light.png](./packages/landing/docs/07-ui-ux-design/brand/images/logo-mark-light.png)
│   │   │   │   │   │   ├── [logo-text-dark.png](./packages/landing/docs/07-ui-ux-design/brand/images/logo-text-dark.png)
│   │   │   │   │   │   └── [logo-text-light.png](./packages/landing/docs/07-ui-ux-design/brand/images/logo-text-light.png)
│   │   │   │   │   ├── svg/
│   │   │   │   │   │   ├── [logo-mark-dark.svg](./packages/landing/docs/07-ui-ux-design/brand/svg/logo-mark-dark.svg)
│   │   │   │   │   │   ├── [logo-mark-light.svg](./packages/landing/docs/07-ui-ux-design/brand/svg/logo-mark-light.svg)
│   │   │   │   │   │   ├── [logo-text-dark.svg](./packages/landing/docs/07-ui-ux-design/brand/svg/logo-text-dark.svg)
│   │   │   │   │   │   └── [logo-text-light.svg](./packages/landing/docs/07-ui-ux-design/brand/svg/logo-text-light.svg)
│   │   │   │   │   └── [brand.sh](./packages/landing/docs/07-ui-ux-design/brand/brand.sh)
│   │   │   │   ├── system/
│   │   │   │   │   ├── [accessibility.md](./packages/landing/docs/07-ui-ux-design/system/accessibility.md)
│   │   │   │   │   ├── [animation.md](./packages/landing/docs/07-ui-ux-design/system/animation.md)
│   │   │   │   │   ├── [components.md](./packages/landing/docs/07-ui-ux-design/system/components.md)
│   │   │   │   │   ├── [design-tokens.md](./packages/landing/docs/07-ui-ux-design/system/design-tokens.md)
│   │   │   │   │   ├── [iconography.md](./packages/landing/docs/07-ui-ux-design/system/iconography.md)
│   │   │   │   │   ├── [layout.md](./packages/landing/docs/07-ui-ux-design/system/layout.md)
│   │   │   │   │   ├── [responsive.md](./packages/landing/docs/07-ui-ux-design/system/responsive.md)
│   │   │   │   │   ├── [screens.md](./packages/landing/docs/07-ui-ux-design/system/screens.md)
│   │   │   │   │   └── [states.md](./packages/landing/docs/07-ui-ux-design/system/states.md)
│   │   │   │   └── [README.md](./packages/landing/docs/07-ui-ux-design/README.md)
│   │   │   ├── 08-tech-stack/
│   │   │   │   └── [README.md](./packages/landing/docs/08-tech-stack/README.md)
│   │   │   ├── 09-testing-strategy/
│   │   │   │   └── [README.md](./packages/landing/docs/09-testing-strategy/README.md)
│   │   │   ├── 10-implementation-plan/
│   │   │   │   └── [README.md](./packages/landing/docs/10-implementation-plan/README.md)
│   │   │   ├── 11-deployment/
│   │   │   │   └── [README.md](./packages/landing/docs/11-deployment/README.md)
│   │   │   ├── 12-operations/
│   │   │   │   └── [README.md](./packages/landing/docs/12-operations/README.md)
│   │   │   ├── [00-overview.md](./packages/landing/docs/00-overview.md)
│   │   │   ├── [01-requirements.md](./packages/landing/docs/01-requirements.md)
│   │   │   ├── [02-features.md](./packages/landing/docs/02-features.md)
│   │   │   ├── [03-user-stories.md](./packages/landing/docs/03-user-stories.md)
│   │   │   ├── [04-architecture.md](./packages/landing/docs/04-architecture.md)
│   │   │   ├── [05-data-model.md](./packages/landing/docs/05-data-model.md)
│   │   │   ├── [06-api-specification.md](./packages/landing/docs/06-api-specification.md)
│   │   │   ├── [07-ui-ux-design.md](./packages/landing/docs/07-ui-ux-design.md)
│   │   │   ├── [08-tech-stack.md](./packages/landing/docs/08-tech-stack.md)
│   │   │   ├── [09-testing-strategy.md](./packages/landing/docs/09-testing-strategy.md)
│   │   │   ├── [10-implementation-plan.md](./packages/landing/docs/10-implementation-plan.md)
│   │   │   ├── [11-deployment.md](./packages/landing/docs/11-deployment.md)
│   │   │   ├── [12-operations.md](./packages/landing/docs/12-operations.md)
│   │   │   └── [README.md](./packages/landing/docs/README.md)
│   │   ├── e2e/
│   │   │   └── [home.spec.ts](./packages/landing/e2e/home.spec.ts)
│   │   ├── public/
│   │   │   ├── fonts/
│   │   │   │   ├── Roboto/
│   │   │   │   │   ├── [Roboto-Italic.ttf](./packages/landing/public/fonts/Roboto/Roboto-Italic.ttf)
│   │   │   │   │   ├── [Roboto-Medium.ttf](./packages/landing/public/fonts/Roboto/Roboto-Medium.ttf)
│   │   │   │   │   ├── [Roboto-MediumItalic.ttf](./packages/landing/public/fonts/Roboto/Roboto-MediumItalic.ttf)
│   │   │   │   │   └── [Roboto-Regular.ttf](./packages/landing/public/fonts/Roboto/Roboto-Regular.ttf)
│   │   │   │   └── Times-New-Roman/
│   │   │   │   │   ├── [Times-New-Roman-Bold-Italic.ttf](./packages/landing/public/fonts/Times-New-Roman/Times-New-Roman-Bold-Italic.ttf)
│   │   │   │   │   ├── [Times-New-Roman-Bold.ttf](./packages/landing/public/fonts/Times-New-Roman/Times-New-Roman-Bold.ttf)
│   │   │   │   │   ├── [Times-New-Roman-Italic.ttf](./packages/landing/public/fonts/Times-New-Roman/Times-New-Roman-Italic.ttf)
│   │   │   │   │   └── [Times-New-Roman-Regular.ttf](./packages/landing/public/fonts/Times-New-Roman/Times-New-Roman-Regular.ttf)
│   │   │   ├── icons/
│   │   │   │   ├── [icon-128x128.png](./packages/landing/public/icons/icon-128x128.png)
│   │   │   │   ├── [icon-144x144.png](./packages/landing/public/icons/icon-144x144.png)
│   │   │   │   ├── [icon-152x152.png](./packages/landing/public/icons/icon-152x152.png)
│   │   │   │   ├── [icon-16x16.png](./packages/landing/public/icons/icon-16x16.png)
│   │   │   │   ├── [icon-180x180.png](./packages/landing/public/icons/icon-180x180.png)
│   │   │   │   ├── [icon-192x192.png](./packages/landing/public/icons/icon-192x192.png)
│   │   │   │   ├── [icon-256x256.png](./packages/landing/public/icons/icon-256x256.png)
│   │   │   │   ├── [icon-32x32.png](./packages/landing/public/icons/icon-32x32.png)
│   │   │   │   ├── [icon-384x384.png](./packages/landing/public/icons/icon-384x384.png)
│   │   │   │   ├── [icon-48x48.png](./packages/landing/public/icons/icon-48x48.png)
│   │   │   │   ├── [icon-512x512.png](./packages/landing/public/icons/icon-512x512.png)
│   │   │   │   ├── [icon-512x512.svg](./packages/landing/public/icons/icon-512x512.svg)
│   │   │   │   ├── [icon-64x64.png](./packages/landing/public/icons/icon-64x64.png)
│   │   │   │   ├── [icon-72x72.png](./packages/landing/public/icons/icon-72x72.png)
│   │   │   │   ├── [icon-96x96.png](./packages/landing/public/icons/icon-96x96.png)
│   │   │   │   └── [icon.svg](./packages/landing/public/icons/icon.svg)
│   │   │   ├── og/
│   │   │   │   ├── [og.png](./packages/landing/public/og/og.png)
│   │   │   │   └── [og.svg](./packages/landing/public/og/og.svg)
│   │   │   ├── [apple-touch-icon.png](./packages/landing/public/apple-touch-icon.png)
│   │   │   ├── [favicon.ico](./packages/landing/public/favicon.ico)
│   │   │   ├── [file.svg](./packages/landing/public/file.svg)
│   │   │   ├── [globe.svg](./packages/landing/public/globe.svg)
│   │   │   ├── [manifest.json](./packages/landing/public/manifest.json)
│   │   │   ├── [next.svg](./packages/landing/public/next.svg)
│   │   │   ├── [robots.txt](./packages/landing/public/robots.txt)
│   │   │   ├── [sitemap.xml](./packages/landing/public/sitemap.xml)
│   │   │   ├── [sw.js](./packages/landing/public/sw.js)
│   │   │   ├── [vercel.svg](./packages/landing/public/vercel.svg)
│   │   │   └── [window.svg](./packages/landing/public/window.svg)
│   │   ├── scripts/
│   │   │   └── sh/
│   │   │   │   └── [post-build.sh](./packages/landing/scripts/sh/post-build.sh)
│   │   ├── src-tauri/
│   │   │   ├── capabilities/
│   │   │   │   └── [default.json](./packages/landing/src-tauri/capabilities/default.json)
│   │   │   ├── icons/
│   │   │   │   ├── android/
│   │   │   │   │   ├── mipmap-anydpi-v26/
│   │   │   │   │   │   └── [ic_launcher.xml](./packages/landing/src-tauri/icons/android/mipmap-anydpi-v26/ic_launcher.xml)
│   │   │   │   │   ├── mipmap-hdpi/
│   │   │   │   │   │   ├── [ic_launcher.png](./packages/landing/src-tauri/icons/android/mipmap-hdpi/ic_launcher.png)
│   │   │   │   │   │   ├── [ic_launcher_foreground.png](./packages/landing/src-tauri/icons/android/mipmap-hdpi/ic_launcher_foreground.png)
│   │   │   │   │   │   └── [ic_launcher_round.png](./packages/landing/src-tauri/icons/android/mipmap-hdpi/ic_launcher_round.png)
│   │   │   │   │   ├── mipmap-mdpi/
│   │   │   │   │   │   ├── [ic_launcher.png](./packages/landing/src-tauri/icons/android/mipmap-mdpi/ic_launcher.png)
│   │   │   │   │   │   ├── [ic_launcher_foreground.png](./packages/landing/src-tauri/icons/android/mipmap-mdpi/ic_launcher_foreground.png)
│   │   │   │   │   │   └── [ic_launcher_round.png](./packages/landing/src-tauri/icons/android/mipmap-mdpi/ic_launcher_round.png)
│   │   │   │   │   ├── mipmap-xhdpi/
│   │   │   │   │   │   ├── [ic_launcher.png](./packages/landing/src-tauri/icons/android/mipmap-xhdpi/ic_launcher.png)
│   │   │   │   │   │   ├── [ic_launcher_foreground.png](./packages/landing/src-tauri/icons/android/mipmap-xhdpi/ic_launcher_foreground.png)
│   │   │   │   │   │   └── [ic_launcher_round.png](./packages/landing/src-tauri/icons/android/mipmap-xhdpi/ic_launcher_round.png)
│   │   │   │   │   ├── mipmap-xxhdpi/
│   │   │   │   │   │   ├── [ic_launcher.png](./packages/landing/src-tauri/icons/android/mipmap-xxhdpi/ic_launcher.png)
│   │   │   │   │   │   ├── [ic_launcher_foreground.png](./packages/landing/src-tauri/icons/android/mipmap-xxhdpi/ic_launcher_foreground.png)
│   │   │   │   │   │   └── [ic_launcher_round.png](./packages/landing/src-tauri/icons/android/mipmap-xxhdpi/ic_launcher_round.png)
│   │   │   │   │   ├── mipmap-xxxhdpi/
│   │   │   │   │   │   ├── [ic_launcher.png](./packages/landing/src-tauri/icons/android/mipmap-xxxhdpi/ic_launcher.png)
│   │   │   │   │   │   ├── [ic_launcher_foreground.png](./packages/landing/src-tauri/icons/android/mipmap-xxxhdpi/ic_launcher_foreground.png)
│   │   │   │   │   │   └── [ic_launcher_round.png](./packages/landing/src-tauri/icons/android/mipmap-xxxhdpi/ic_launcher_round.png)
│   │   │   │   │   └── values/
│   │   │   │   │   │   └── [ic_launcher_background.xml](./packages/landing/src-tauri/icons/android/values/ic_launcher_background.xml)
│   │   │   │   ├── ios/
│   │   │   │   │   ├── [AppIcon-20x20@1x.png](./packages/landing/src-tauri/icons/ios/AppIcon-20x20@1x.png)
│   │   │   │   │   ├── [AppIcon-20x20@2x-1.png](./packages/landing/src-tauri/icons/ios/AppIcon-20x20@2x-1.png)
│   │   │   │   │   ├── [AppIcon-20x20@2x.png](./packages/landing/src-tauri/icons/ios/AppIcon-20x20@2x.png)
│   │   │   │   │   ├── [AppIcon-20x20@3x.png](./packages/landing/src-tauri/icons/ios/AppIcon-20x20@3x.png)
│   │   │   │   │   ├── [AppIcon-29x29@1x.png](./packages/landing/src-tauri/icons/ios/AppIcon-29x29@1x.png)
│   │   │   │   │   ├── [AppIcon-29x29@2x-1.png](./packages/landing/src-tauri/icons/ios/AppIcon-29x29@2x-1.png)
│   │   │   │   │   ├── [AppIcon-29x29@2x.png](./packages/landing/src-tauri/icons/ios/AppIcon-29x29@2x.png)
│   │   │   │   │   ├── [AppIcon-29x29@3x.png](./packages/landing/src-tauri/icons/ios/AppIcon-29x29@3x.png)
│   │   │   │   │   ├── [AppIcon-40x40@1x.png](./packages/landing/src-tauri/icons/ios/AppIcon-40x40@1x.png)
│   │   │   │   │   ├── [AppIcon-40x40@2x-1.png](./packages/landing/src-tauri/icons/ios/AppIcon-40x40@2x-1.png)
│   │   │   │   │   ├── [AppIcon-40x40@2x.png](./packages/landing/src-tauri/icons/ios/AppIcon-40x40@2x.png)
│   │   │   │   │   ├── [AppIcon-40x40@3x.png](./packages/landing/src-tauri/icons/ios/AppIcon-40x40@3x.png)
│   │   │   │   │   ├── [AppIcon-512@2x.png](./packages/landing/src-tauri/icons/ios/AppIcon-512@2x.png)
│   │   │   │   │   ├── [AppIcon-60x60@2x.png](./packages/landing/src-tauri/icons/ios/AppIcon-60x60@2x.png)
│   │   │   │   │   ├── [AppIcon-60x60@3x.png](./packages/landing/src-tauri/icons/ios/AppIcon-60x60@3x.png)
│   │   │   │   │   ├── [AppIcon-76x76@1x.png](./packages/landing/src-tauri/icons/ios/AppIcon-76x76@1x.png)
│   │   │   │   │   ├── [AppIcon-76x76@2x.png](./packages/landing/src-tauri/icons/ios/AppIcon-76x76@2x.png)
│   │   │   │   │   └── [AppIcon-83.5x83.5@2x.png](./packages/landing/src-tauri/icons/ios/AppIcon-83.5x83.5@2x.png)
│   │   │   │   ├── [128x128.png](./packages/landing/src-tauri/icons/128x128.png)
│   │   │   │   ├── [128x128@2x.png](./packages/landing/src-tauri/icons/128x128@2x.png)
│   │   │   │   ├── [256x256.png](./packages/landing/src-tauri/icons/256x256.png)
│   │   │   │   ├── [32x32.png](./packages/landing/src-tauri/icons/32x32.png)
│   │   │   │   ├── [64x64.png](./packages/landing/src-tauri/icons/64x64.png)
│   │   │   │   ├── [create-icons.sh](./packages/landing/src-tauri/icons/create-icons.sh)
│   │   │   │   ├── [icon.icns](./packages/landing/src-tauri/icons/icon.icns)
│   │   │   │   ├── [icon.ico](./packages/landing/src-tauri/icons/icon.ico)
│   │   │   │   ├── [icon.png](./packages/landing/src-tauri/icons/icon.png)
│   │   │   │   ├── [Square107x107Logo.png](./packages/landing/src-tauri/icons/Square107x107Logo.png)
│   │   │   │   ├── [Square142x142Logo.png](./packages/landing/src-tauri/icons/Square142x142Logo.png)
│   │   │   │   ├── [Square150x150Logo.png](./packages/landing/src-tauri/icons/Square150x150Logo.png)
│   │   │   │   ├── [Square284x284Logo.png](./packages/landing/src-tauri/icons/Square284x284Logo.png)
│   │   │   │   ├── [Square30x30Logo.png](./packages/landing/src-tauri/icons/Square30x30Logo.png)
│   │   │   │   ├── [Square310x310Logo.png](./packages/landing/src-tauri/icons/Square310x310Logo.png)
│   │   │   │   ├── [Square44x44Logo.png](./packages/landing/src-tauri/icons/Square44x44Logo.png)
│   │   │   │   ├── [Square71x71Logo.png](./packages/landing/src-tauri/icons/Square71x71Logo.png)
│   │   │   │   ├── [Square89x89Logo.png](./packages/landing/src-tauri/icons/Square89x89Logo.png)
│   │   │   │   └── [StoreLogo.png](./packages/landing/src-tauri/icons/StoreLogo.png)
│   │   │   ├── src/
│   │   │   │   ├── [lib.rs](./packages/landing/src-tauri/src/lib.rs)
│   │   │   │   └── [main.rs](./packages/landing/src-tauri/src/main.rs)
│   │   │   ├── [build.rs](./packages/landing/src-tauri/build.rs)
│   │   │   ├── [Cargo.lock](./packages/landing/src-tauri/Cargo.lock)
│   │   │   ├── [Cargo.toml](./packages/landing/src-tauri/Cargo.toml)
│   │   │   └── [tauri.conf.json](./packages/landing/src-tauri/tauri.conf.json)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── [default.tsx](./packages/landing/src/app/default.tsx)
│   │   │   │   ├── [error.tsx](./packages/landing/src/app/error.tsx)
│   │   │   │   ├── [favicon.ico](./packages/landing/src/app/favicon.ico)
│   │   │   │   ├── [forbidden.tsx](./packages/landing/src/app/forbidden.tsx)
│   │   │   │   ├── [global-error.tsx](./packages/landing/src/app/global-error.tsx)
│   │   │   │   ├── [layout.tsx](./packages/landing/src/app/layout.tsx)
│   │   │   │   ├── [loading.tsx](./packages/landing/src/app/loading.tsx)
│   │   │   │   ├── [not-found.tsx](./packages/landing/src/app/not-found.tsx)
│   │   │   │   ├── [page.tsx](./packages/landing/src/app/page.tsx)
│   │   │   │   ├── [robots.ts](./packages/landing/src/app/robots.ts)
│   │   │   │   ├── [template.tsx](./packages/landing/src/app/template.tsx)
│   │   │   │   └── [unauthorized.tsx](./packages/landing/src/app/unauthorized.tsx)
│   │   │   ├── components/
│   │   │   │   ├── atoms/
│   │   │   │   │   └── [GlyphLoading.tsx](./packages/landing/src/components/atoms/GlyphLoading.tsx)
│   │   │   │   ├── layout/
│   │   │   │   │   └── [RootLayoutClient.tsx](./packages/landing/src/components/layout/RootLayoutClient.tsx)
│   │   │   │   ├── organisms/
│   │   │   │   │   └── layout/
│   │   │   │   │   │   └── [Breadcrumb.tsx](./packages/landing/src/components/organisms/layout/Breadcrumb.tsx)
│   │   │   │   ├── routes/
│   │   │   │   │   └── resume/
│   │   │   │   │   │   ├── [data.ts](./packages/landing/src/components/routes/resume/data.ts)
│   │   │   │   │   │   ├── [education.ts](./packages/landing/src/components/routes/resume/education.ts)
│   │   │   │   │   │   ├── [experience.ts](./packages/landing/src/components/routes/resume/experience.ts)
│   │   │   │   │   │   ├── [profile.ts](./packages/landing/src/components/routes/resume/profile.ts)
│   │   │   │   │   │   ├── [projects.ts](./packages/landing/src/components/routes/resume/projects.ts)
│   │   │   │   │   │   ├── [ResumeEntry.tsx](./packages/landing/src/components/routes/resume/ResumeEntry.tsx)
│   │   │   │   │   │   ├── [ResumeView.tsx](./packages/landing/src/components/routes/resume/ResumeView.tsx)
│   │   │   │   │   │   ├── [Sections.tsx](./packages/landing/src/components/routes/resume/Sections.tsx)
│   │   │   │   │   │   ├── [skills.ts](./packages/landing/src/components/routes/resume/skills.ts)
│   │   │   │   │   │   └── [types.ts](./packages/landing/src/components/routes/resume/types.ts)
│   │   │   │   └── templates/
│   │   │   │   │   └── shared/
│   │   │   │   │       └── ErrorTemplate/
│   │   │   │   │           ├── [ErrorTemplate.tsx](./packages/landing/src/components/templates/shared/ErrorTemplate/ErrorTemplate.tsx)
│   │   │   │   │           └── [index.ts](./packages/landing/src/components/templates/shared/ErrorTemplate/index.ts)
│   │   │   ├── hooks/
│   │   │   │   └── [useSWRegister.ts](./packages/landing/src/hooks/useSWRegister.ts)
│   │   │   └── styles/
│   │   │   │   ├── [globals.css](./packages/landing/src/styles/globals.css)
│   │   │   │   └── [themes.css](./packages/landing/src/styles/themes.css)
│   │   ├── [AGENTS.md](./packages/landing/AGENTS.md)
│   │   ├── [docker-compose.yaml](./packages/landing/docker-compose.yaml)
│   │   ├── [Dockerfile](./packages/landing/Dockerfile)
│   │   ├── [eslint.config.mts](./packages/landing/eslint.config.mts)
│   │   ├── [jest.config.ts](./packages/landing/jest.config.ts)
│   │   ├── [jest.setup.ts](./packages/landing/jest.setup.ts)
│   │   ├── [LICENSE](./packages/landing/LICENSE)
│   │   ├── [next.config.ts](./packages/landing/next.config.ts)
│   │   ├── [package.json](./packages/landing/package.json)
│   │   ├── [playwright.config.ts](./packages/landing/playwright.config.ts)
│   │   ├── [postcss.config.mjs](./packages/landing/postcss.config.mjs)
│   │   ├── [README.md](./packages/landing/README.md)
│   │   ├── [TREE.md](./packages/landing/TREE.md)
│   │   └── [tsconfig.json](./packages/landing/tsconfig.json)
│   ├── modules/
│   │   ├── css/
│   │   │   ├── base.css/
│   │   │   │   ├── public/
│   │   │   │   │   ├── images/
│   │   │   │   │   │   ├── [base.dark.png](./packages/modules/css/base.css/public/images/base.dark.png)
│   │   │   │   │   │   └── [base.light.png](./packages/modules/css/base.css/public/images/base.light.png)
│   │   │   │   │   ├── [index.html](./packages/modules/css/base.css/public/index.html)
│   │   │   │   │   └── [index.png](./packages/modules/css/base.css/public/index.png)
│   │   │   │   ├── scripts/
│   │   │   │   │   ├── [build.sh](./packages/modules/css/base.css/scripts/build.sh)
│   │   │   │   │   ├── [examples.ts](./packages/modules/css/base.css/scripts/examples.ts)
│   │   │   │   │   └── [post-build.ts](./packages/modules/css/base.css/scripts/post-build.ts)
│   │   │   │   ├── src/
│   │   │   │   │   ├── core/
│   │   │   │   │   │   ├── [_blockquote.scss](./packages/modules/css/base.css/src/core/_blockquote.scss)
│   │   │   │   │   │   ├── [_code.scss](./packages/modules/css/base.css/src/core/_code.scss)
│   │   │   │   │   │   ├── [_embedded.scss](./packages/modules/css/base.css/src/core/_embedded.scss)
│   │   │   │   │   │   ├── [_forms.scss](./packages/modules/css/base.css/src/core/_forms.scss)
│   │   │   │   │   │   ├── [_headings.scss](./packages/modules/css/base.css/src/core/_headings.scss)
│   │   │   │   │   │   ├── [_interactive.scss](./packages/modules/css/base.css/src/core/_interactive.scss)
│   │   │   │   │   │   ├── [_lists.scss](./packages/modules/css/base.css/src/core/_lists.scss)
│   │   │   │   │   │   ├── [_misc.scss](./packages/modules/css/base.css/src/core/_misc.scss)
│   │   │   │   │   │   ├── [_reset.scss](./packages/modules/css/base.css/src/core/_reset.scss)
│   │   │   │   │   │   ├── [_root.scss](./packages/modules/css/base.css/src/core/_root.scss)
│   │   │   │   │   │   ├── [_sectioning.scss](./packages/modules/css/base.css/src/core/_sectioning.scss)
│   │   │   │   │   │   ├── [_tables.scss](./packages/modules/css/base.css/src/core/_tables.scss)
│   │   │   │   │   │   └── [_text.scss](./packages/modules/css/base.css/src/core/_text.scss)
│   │   │   │   │   ├── [_base-core.scss](./packages/modules/css/base.css/src/_base-core.scss)
│   │   │   │   │   └── [base.scss](./packages/modules/css/base.css/src/base.scss)
│   │   │   │   ├── [AGENTS.md](./packages/modules/css/base.css/AGENTS.md)
│   │   │   │   ├── [metadata.schema.json](./packages/modules/css/base.css/metadata.schema.json)
│   │   │   │   ├── [package.json](./packages/modules/css/base.css/package.json)
│   │   │   │   ├── [README.md](./packages/modules/css/base.css/README.md)
│   │   │   │   └── [tsconfig.json](./packages/modules/css/base.css/tsconfig.json)
│   │   │   ├── tw.css/
│   │   │   │   ├── scripts/
│   │   │   │   │   ├── [build.sh](./packages/modules/css/tw.css/scripts/build.sh)
│   │   │   │   │   └── [post-build.ts](./packages/modules/css/tw.css/scripts/post-build.ts)
│   │   │   │   ├── src/
│   │   │   │   │   ├── backgrounds/
│   │   │   │   │   │   ├── [_background-attachment.scss](./packages/modules/css/tw.css/src/backgrounds/_background-attachment.scss)
│   │   │   │   │   │   ├── [_background-clip.scss](./packages/modules/css/tw.css/src/backgrounds/_background-clip.scss)
│   │   │   │   │   │   ├── [_background-color.scss](./packages/modules/css/tw.css/src/backgrounds/_background-color.scss)
│   │   │   │   │   │   ├── [_background-image.scss](./packages/modules/css/tw.css/src/backgrounds/_background-image.scss)
│   │   │   │   │   │   ├── [_background-origin.scss](./packages/modules/css/tw.css/src/backgrounds/_background-origin.scss)
│   │   │   │   │   │   ├── [_background-position.scss](./packages/modules/css/tw.css/src/backgrounds/_background-position.scss)
│   │   │   │   │   │   ├── [_background-repeat.scss](./packages/modules/css/tw.css/src/backgrounds/_background-repeat.scss)
│   │   │   │   │   │   └── [_background-size.scss](./packages/modules/css/tw.css/src/backgrounds/_background-size.scss)
│   │   │   │   │   ├── borders/
│   │   │   │   │   │   ├── [_border-color.scss](./packages/modules/css/tw.css/src/borders/_border-color.scss)
│   │   │   │   │   │   ├── [_border-radius.scss](./packages/modules/css/tw.css/src/borders/_border-radius.scss)
│   │   │   │   │   │   ├── [_border-style.scss](./packages/modules/css/tw.css/src/borders/_border-style.scss)
│   │   │   │   │   │   └── [_border-width.scss](./packages/modules/css/tw.css/src/borders/_border-width.scss)
│   │   │   │   │   ├── colors/
│   │   │   │   │   │   └── [_colors.scss](./packages/modules/css/tw.css/src/colors/_colors.scss)
│   │   │   │   │   ├── effects/
│   │   │   │   │   │   ├── [_background-blend-mode.scss](./packages/modules/css/tw.css/src/effects/_background-blend-mode.scss)
│   │   │   │   │   │   ├── [_box-shadow.scss](./packages/modules/css/tw.css/src/effects/_box-shadow.scss)
│   │   │   │   │   │   ├── [_mask-clip.scss](./packages/modules/css/tw.css/src/effects/_mask-clip.scss)
│   │   │   │   │   │   ├── [_mask-composite.scss](./packages/modules/css/tw.css/src/effects/_mask-composite.scss)
│   │   │   │   │   │   ├── [_mask-image.scss](./packages/modules/css/tw.css/src/effects/_mask-image.scss)
│   │   │   │   │   │   ├── [_mask-mode.scss](./packages/modules/css/tw.css/src/effects/_mask-mode.scss)
│   │   │   │   │   │   ├── [_mask-origin.scss](./packages/modules/css/tw.css/src/effects/_mask-origin.scss)
│   │   │   │   │   │   ├── [_mask-position.scss](./packages/modules/css/tw.css/src/effects/_mask-position.scss)
│   │   │   │   │   │   ├── [_mask-repeat.scss](./packages/modules/css/tw.css/src/effects/_mask-repeat.scss)
│   │   │   │   │   │   ├── [_mask-size.scss](./packages/modules/css/tw.css/src/effects/_mask-size.scss)
│   │   │   │   │   │   ├── [_mask-type.scss](./packages/modules/css/tw.css/src/effects/_mask-type.scss)
│   │   │   │   │   │   ├── [_mix-blend-mode.scss](./packages/modules/css/tw.css/src/effects/_mix-blend-mode.scss)
│   │   │   │   │   │   ├── [_opacity.scss](./packages/modules/css/tw.css/src/effects/_opacity.scss)
│   │   │   │   │   │   └── [_text-shadow.scss](./packages/modules/css/tw.css/src/effects/_text-shadow.scss)
│   │   │   │   │   ├── filters/
│   │   │   │   │   │   ├── [_backdrop-blur.scss](./packages/modules/css/tw.css/src/filters/_backdrop-blur.scss)
│   │   │   │   │   │   ├── [_backdrop-brightness.scss](./packages/modules/css/tw.css/src/filters/_backdrop-brightness.scss)
│   │   │   │   │   │   ├── [_backdrop-contrast.scss](./packages/modules/css/tw.css/src/filters/_backdrop-contrast.scss)
│   │   │   │   │   │   ├── [_backdrop-filter.scss](./packages/modules/css/tw.css/src/filters/_backdrop-filter.scss)
│   │   │   │   │   │   ├── [_backdrop-grayscale.scss](./packages/modules/css/tw.css/src/filters/_backdrop-grayscale.scss)
│   │   │   │   │   │   ├── [_backdrop-hue-rotate.scss](./packages/modules/css/tw.css/src/filters/_backdrop-hue-rotate.scss)
│   │   │   │   │   │   ├── [_backdrop-invert.scss](./packages/modules/css/tw.css/src/filters/_backdrop-invert.scss)
│   │   │   │   │   │   ├── [_backdrop-opacity.scss](./packages/modules/css/tw.css/src/filters/_backdrop-opacity.scss)
│   │   │   │   │   │   ├── [_backdrop-saturate.scss](./packages/modules/css/tw.css/src/filters/_backdrop-saturate.scss)
│   │   │   │   │   │   ├── [_backdrop-sepia.scss](./packages/modules/css/tw.css/src/filters/_backdrop-sepia.scss)
│   │   │   │   │   │   ├── [_blur.scss](./packages/modules/css/tw.css/src/filters/_blur.scss)
│   │   │   │   │   │   ├── [_brightness.scss](./packages/modules/css/tw.css/src/filters/_brightness.scss)
│   │   │   │   │   │   ├── [_contrast.scss](./packages/modules/css/tw.css/src/filters/_contrast.scss)
│   │   │   │   │   │   ├── [_drop-shadow.scss](./packages/modules/css/tw.css/src/filters/_drop-shadow.scss)
│   │   │   │   │   │   ├── [_filter-composite.scss](./packages/modules/css/tw.css/src/filters/_filter-composite.scss)
│   │   │   │   │   │   ├── [_filter.scss](./packages/modules/css/tw.css/src/filters/_filter.scss)
│   │   │   │   │   │   ├── [_grayscale.scss](./packages/modules/css/tw.css/src/filters/_grayscale.scss)
│   │   │   │   │   │   ├── [_hue-rotate.scss](./packages/modules/css/tw.css/src/filters/_hue-rotate.scss)
│   │   │   │   │   │   ├── [_invert.scss](./packages/modules/css/tw.css/src/filters/_invert.scss)
│   │   │   │   │   │   ├── [_saturate.scss](./packages/modules/css/tw.css/src/filters/_saturate.scss)
│   │   │   │   │   │   └── [_sepia.scss](./packages/modules/css/tw.css/src/filters/_sepia.scss)
│   │   │   │   │   ├── flexgrid/
│   │   │   │   │   │   ├── [_align-content.scss](./packages/modules/css/tw.css/src/flexgrid/_align-content.scss)
│   │   │   │   │   │   ├── [_align-items.scss](./packages/modules/css/tw.css/src/flexgrid/_align-items.scss)
│   │   │   │   │   │   ├── [_align-self.scss](./packages/modules/css/tw.css/src/flexgrid/_align-self.scss)
│   │   │   │   │   │   ├── [_flex-basis.scss](./packages/modules/css/tw.css/src/flexgrid/_flex-basis.scss)
│   │   │   │   │   │   ├── [_flex-direction.scss](./packages/modules/css/tw.css/src/flexgrid/_flex-direction.scss)
│   │   │   │   │   │   ├── [_flex-grow.scss](./packages/modules/css/tw.css/src/flexgrid/_flex-grow.scss)
│   │   │   │   │   │   ├── [_flex-shrink.scss](./packages/modules/css/tw.css/src/flexgrid/_flex-shrink.scss)
│   │   │   │   │   │   ├── [_flex-wrap.scss](./packages/modules/css/tw.css/src/flexgrid/_flex-wrap.scss)
│   │   │   │   │   │   ├── [_flex.scss](./packages/modules/css/tw.css/src/flexgrid/_flex.scss)
│   │   │   │   │   │   ├── [_gap.scss](./packages/modules/css/tw.css/src/flexgrid/_gap.scss)
│   │   │   │   │   │   ├── [_grid-auto-columns.scss](./packages/modules/css/tw.css/src/flexgrid/_grid-auto-columns.scss)
│   │   │   │   │   │   ├── [_grid-auto-flow.scss](./packages/modules/css/tw.css/src/flexgrid/_grid-auto-flow.scss)
│   │   │   │   │   │   ├── [_grid-auto-rows.scss](./packages/modules/css/tw.css/src/flexgrid/_grid-auto-rows.scss)
│   │   │   │   │   │   ├── [_grid-column.scss](./packages/modules/css/tw.css/src/flexgrid/_grid-column.scss)
│   │   │   │   │   │   ├── [_grid-row.scss](./packages/modules/css/tw.css/src/flexgrid/_grid-row.scss)
│   │   │   │   │   │   ├── [_grid-template-columns.scss](./packages/modules/css/tw.css/src/flexgrid/_grid-template-columns.scss)
│   │   │   │   │   │   ├── [_grid-template-rows.scss](./packages/modules/css/tw.css/src/flexgrid/_grid-template-rows.scss)
│   │   │   │   │   │   ├── [_justify-content.scss](./packages/modules/css/tw.css/src/flexgrid/_justify-content.scss)
│   │   │   │   │   │   ├── [_justify-items.scss](./packages/modules/css/tw.css/src/flexgrid/_justify-items.scss)
│   │   │   │   │   │   ├── [_justify-self.scss](./packages/modules/css/tw.css/src/flexgrid/_justify-self.scss)
│   │   │   │   │   │   ├── [_order.scss](./packages/modules/css/tw.css/src/flexgrid/_order.scss)
│   │   │   │   │   │   ├── [_place-content.scss](./packages/modules/css/tw.css/src/flexgrid/_place-content.scss)
│   │   │   │   │   │   ├── [_place-items.scss](./packages/modules/css/tw.css/src/flexgrid/_place-items.scss)
│   │   │   │   │   │   └── [_place-self.scss](./packages/modules/css/tw.css/src/flexgrid/_place-self.scss)
│   │   │   │   │   ├── interactivity/
│   │   │   │   │   │   ├── [_accent-color.scss](./packages/modules/css/tw.css/src/interactivity/_accent-color.scss)
│   │   │   │   │   │   ├── [_appearance.scss](./packages/modules/css/tw.css/src/interactivity/_appearance.scss)
│   │   │   │   │   │   ├── [_caret-color.scss](./packages/modules/css/tw.css/src/interactivity/_caret-color.scss)
│   │   │   │   │   │   ├── [_color-scheme.scss](./packages/modules/css/tw.css/src/interactivity/_color-scheme.scss)
│   │   │   │   │   │   ├── [_cursor.scss](./packages/modules/css/tw.css/src/interactivity/_cursor.scss)
│   │   │   │   │   │   ├── [_field-sizing.scss](./packages/modules/css/tw.css/src/interactivity/_field-sizing.scss)
│   │   │   │   │   │   ├── [_pointer-events.scss](./packages/modules/css/tw.css/src/interactivity/_pointer-events.scss)
│   │   │   │   │   │   ├── [_resize.scss](./packages/modules/css/tw.css/src/interactivity/_resize.scss)
│   │   │   │   │   │   ├── [_scroll-behavior.scss](./packages/modules/css/tw.css/src/interactivity/_scroll-behavior.scss)
│   │   │   │   │   │   ├── [_scroll-margin.scss](./packages/modules/css/tw.css/src/interactivity/_scroll-margin.scss)
│   │   │   │   │   │   ├── [_scroll-padding.scss](./packages/modules/css/tw.css/src/interactivity/_scroll-padding.scss)
│   │   │   │   │   │   ├── [_scroll-snap-align.scss](./packages/modules/css/tw.css/src/interactivity/_scroll-snap-align.scss)
│   │   │   │   │   │   ├── [_scroll-snap-stop.scss](./packages/modules/css/tw.css/src/interactivity/_scroll-snap-stop.scss)
│   │   │   │   │   │   ├── [_scroll-snap-type.scss](./packages/modules/css/tw.css/src/interactivity/_scroll-snap-type.scss)
│   │   │   │   │   │   ├── [_scrollbar-gutter.scss](./packages/modules/css/tw.css/src/interactivity/_scrollbar-gutter.scss)
│   │   │   │   │   │   ├── [_scrollbar.scss](./packages/modules/css/tw.css/src/interactivity/_scrollbar.scss)
│   │   │   │   │   │   ├── [_touch-action.scss](./packages/modules/css/tw.css/src/interactivity/_touch-action.scss)
│   │   │   │   │   │   ├── [_user-select.scss](./packages/modules/css/tw.css/src/interactivity/_user-select.scss)
│   │   │   │   │   │   └── [_will-change.scss](./packages/modules/css/tw.css/src/interactivity/_will-change.scss)
│   │   │   │   │   ├── layout/
│   │   │   │   │   │   ├── [_aspect-ratio.scss](./packages/modules/css/tw.css/src/layout/_aspect-ratio.scss)
│   │   │   │   │   │   ├── [_box-decoration-break.scss](./packages/modules/css/tw.css/src/layout/_box-decoration-break.scss)
│   │   │   │   │   │   ├── [_box-sizing.scss](./packages/modules/css/tw.css/src/layout/_box-sizing.scss)
│   │   │   │   │   │   ├── [_break-after.scss](./packages/modules/css/tw.css/src/layout/_break-after.scss)
│   │   │   │   │   │   ├── [_break-before.scss](./packages/modules/css/tw.css/src/layout/_break-before.scss)
│   │   │   │   │   │   ├── [_break-inside.scss](./packages/modules/css/tw.css/src/layout/_break-inside.scss)
│   │   │   │   │   │   ├── [_clear.scss](./packages/modules/css/tw.css/src/layout/_clear.scss)
│   │   │   │   │   │   ├── [_columns.scss](./packages/modules/css/tw.css/src/layout/_columns.scss)
│   │   │   │   │   │   ├── [_display.scss](./packages/modules/css/tw.css/src/layout/_display.scss)
│   │   │   │   │   │   ├── [_float.scss](./packages/modules/css/tw.css/src/layout/_float.scss)
│   │   │   │   │   │   ├── [_inset.scss](./packages/modules/css/tw.css/src/layout/_inset.scss)
│   │   │   │   │   │   ├── [_isolation.scss](./packages/modules/css/tw.css/src/layout/_isolation.scss)
│   │   │   │   │   │   ├── [_object-fit.scss](./packages/modules/css/tw.css/src/layout/_object-fit.scss)
│   │   │   │   │   │   ├── [_object-position.scss](./packages/modules/css/tw.css/src/layout/_object-position.scss)
│   │   │   │   │   │   ├── [_overflow.scss](./packages/modules/css/tw.css/src/layout/_overflow.scss)
│   │   │   │   │   │   ├── [_overscroll-behavior.scss](./packages/modules/css/tw.css/src/layout/_overscroll-behavior.scss)
│   │   │   │   │   │   ├── [_position.scss](./packages/modules/css/tw.css/src/layout/_position.scss)
│   │   │   │   │   │   ├── [_visibility.scss](./packages/modules/css/tw.css/src/layout/_visibility.scss)
│   │   │   │   │   │   └── [_z-index.scss](./packages/modules/css/tw.css/src/layout/_z-index.scss)
│   │   │   │   │   ├── sizing/
│   │   │   │   │   │   ├── [_block-size.scss](./packages/modules/css/tw.css/src/sizing/_block-size.scss)
│   │   │   │   │   │   ├── [_height.scss](./packages/modules/css/tw.css/src/sizing/_height.scss)
│   │   │   │   │   │   ├── [_inline-size.scss](./packages/modules/css/tw.css/src/sizing/_inline-size.scss)
│   │   │   │   │   │   ├── [_max-block-size.scss](./packages/modules/css/tw.css/src/sizing/_max-block-size.scss)
│   │   │   │   │   │   ├── [_max-height.scss](./packages/modules/css/tw.css/src/sizing/_max-height.scss)
│   │   │   │   │   │   ├── [_max-inline-size.scss](./packages/modules/css/tw.css/src/sizing/_max-inline-size.scss)
│   │   │   │   │   │   ├── [_max-width.scss](./packages/modules/css/tw.css/src/sizing/_max-width.scss)
│   │   │   │   │   │   ├── [_min-block-size.scss](./packages/modules/css/tw.css/src/sizing/_min-block-size.scss)
│   │   │   │   │   │   ├── [_min-height.scss](./packages/modules/css/tw.css/src/sizing/_min-height.scss)
│   │   │   │   │   │   ├── [_min-inline-size.scss](./packages/modules/css/tw.css/src/sizing/_min-inline-size.scss)
│   │   │   │   │   │   ├── [_min-width.scss](./packages/modules/css/tw.css/src/sizing/_min-width.scss)
│   │   │   │   │   │   └── [_width.scss](./packages/modules/css/tw.css/src/sizing/_width.scss)
│   │   │   │   │   ├── spacing/
│   │   │   │   │   │   ├── [_margin.scss](./packages/modules/css/tw.css/src/spacing/_margin.scss)
│   │   │   │   │   │   └── [_padding.scss](./packages/modules/css/tw.css/src/spacing/_padding.scss)
│   │   │   │   │   ├── tables/
│   │   │   │   │   │   ├── [_border-collapse.scss](./packages/modules/css/tw.css/src/tables/_border-collapse.scss)
│   │   │   │   │   │   ├── [_border-spacing.scss](./packages/modules/css/tw.css/src/tables/_border-spacing.scss)
│   │   │   │   │   │   ├── [_caption-side.scss](./packages/modules/css/tw.css/src/tables/_caption-side.scss)
│   │   │   │   │   │   └── [_table-layout.scss](./packages/modules/css/tw.css/src/tables/_table-layout.scss)
│   │   │   │   │   ├── transforms/
│   │   │   │   │   │   ├── [_backface-visibility.scss](./packages/modules/css/tw.css/src/transforms/_backface-visibility.scss)
│   │   │   │   │   │   ├── [_perspective-origin.scss](./packages/modules/css/tw.css/src/transforms/_perspective-origin.scss)
│   │   │   │   │   │   ├── [_perspective.scss](./packages/modules/css/tw.css/src/transforms/_perspective.scss)
│   │   │   │   │   │   ├── [_rotate.scss](./packages/modules/css/tw.css/src/transforms/_rotate.scss)
│   │   │   │   │   │   ├── [_scale.scss](./packages/modules/css/tw.css/src/transforms/_scale.scss)
│   │   │   │   │   │   ├── [_skew.scss](./packages/modules/css/tw.css/src/transforms/_skew.scss)
│   │   │   │   │   │   ├── [_transform-composite.scss](./packages/modules/css/tw.css/src/transforms/_transform-composite.scss)
│   │   │   │   │   │   ├── [_transform-origin.scss](./packages/modules/css/tw.css/src/transforms/_transform-origin.scss)
│   │   │   │   │   │   ├── [_transform-style.scss](./packages/modules/css/tw.css/src/transforms/_transform-style.scss)
│   │   │   │   │   │   ├── [_transform.scss](./packages/modules/css/tw.css/src/transforms/_transform.scss)
│   │   │   │   │   │   ├── [_translate.scss](./packages/modules/css/tw.css/src/transforms/_translate.scss)
│   │   │   │   │   │   └── [_zoom.scss](./packages/modules/css/tw.css/src/transforms/_zoom.scss)
│   │   │   │   │   ├── transitions/
│   │   │   │   │   │   ├── [_animation.scss](./packages/modules/css/tw.css/src/transitions/_animation.scss)
│   │   │   │   │   │   ├── [_transition-behavior.scss](./packages/modules/css/tw.css/src/transitions/_transition-behavior.scss)
│   │   │   │   │   │   ├── [_transition-delay.scss](./packages/modules/css/tw.css/src/transitions/_transition-delay.scss)
│   │   │   │   │   │   ├── [_transition-duration.scss](./packages/modules/css/tw.css/src/transitions/_transition-duration.scss)
│   │   │   │   │   │   ├── [_transition-property.scss](./packages/modules/css/tw.css/src/transitions/_transition-property.scss)
│   │   │   │   │   │   └── [_transition-timing-function.scss](./packages/modules/css/tw.css/src/transitions/_transition-timing-function.scss)
│   │   │   │   │   ├── typography/
│   │   │   │   │   │   ├── [_content.scss](./packages/modules/css/tw.css/src/typography/_content.scss)
│   │   │   │   │   │   ├── [_font-family.scss](./packages/modules/css/tw.css/src/typography/_font-family.scss)
│   │   │   │   │   │   ├── [_font-feature-settings.scss](./packages/modules/css/tw.css/src/typography/_font-feature-settings.scss)
│   │   │   │   │   │   ├── [_font-size.scss](./packages/modules/css/tw.css/src/typography/_font-size.scss)
│   │   │   │   │   │   ├── [_font-smoothing.scss](./packages/modules/css/tw.css/src/typography/_font-smoothing.scss)
│   │   │   │   │   │   ├── [_font-stretch.scss](./packages/modules/css/tw.css/src/typography/_font-stretch.scss)
│   │   │   │   │   │   ├── [_font-style.scss](./packages/modules/css/tw.css/src/typography/_font-style.scss)
│   │   │   │   │   │   ├── [_font-variant-numeric.scss](./packages/modules/css/tw.css/src/typography/_font-variant-numeric.scss)
│   │   │   │   │   │   ├── [_font-weight.scss](./packages/modules/css/tw.css/src/typography/_font-weight.scss)
│   │   │   │   │   │   ├── [_hyphens.scss](./packages/modules/css/tw.css/src/typography/_hyphens.scss)
│   │   │   │   │   │   ├── [_letter-spacing.scss](./packages/modules/css/tw.css/src/typography/_letter-spacing.scss)
│   │   │   │   │   │   ├── [_line-clamp.scss](./packages/modules/css/tw.css/src/typography/_line-clamp.scss)
│   │   │   │   │   │   ├── [_line-height.scss](./packages/modules/css/tw.css/src/typography/_line-height.scss)
│   │   │   │   │   │   ├── [_list-style-image.scss](./packages/modules/css/tw.css/src/typography/_list-style-image.scss)
│   │   │   │   │   │   ├── [_list-style-position.scss](./packages/modules/css/tw.css/src/typography/_list-style-position.scss)
│   │   │   │   │   │   ├── [_list-style-type.scss](./packages/modules/css/tw.css/src/typography/_list-style-type.scss)
│   │   │   │   │   │   ├── [_overflow-wrap.scss](./packages/modules/css/tw.css/src/typography/_overflow-wrap.scss)
│   │   │   │   │   │   ├── [_tab-size.scss](./packages/modules/css/tw.css/src/typography/_tab-size.scss)
│   │   │   │   │   │   ├── [_text-align.scss](./packages/modules/css/tw.css/src/typography/_text-align.scss)
│   │   │   │   │   │   ├── [_text-color.scss](./packages/modules/css/tw.css/src/typography/_text-color.scss)
│   │   │   │   │   │   ├── [_text-decoration-color.scss](./packages/modules/css/tw.css/src/typography/_text-decoration-color.scss)
│   │   │   │   │   │   ├── [_text-decoration-line.scss](./packages/modules/css/tw.css/src/typography/_text-decoration-line.scss)
│   │   │   │   │   │   ├── [_text-decoration-style.scss](./packages/modules/css/tw.css/src/typography/_text-decoration-style.scss)
│   │   │   │   │   │   ├── [_text-decoration-thickness.scss](./packages/modules/css/tw.css/src/typography/_text-decoration-thickness.scss)
│   │   │   │   │   │   ├── [_text-indent.scss](./packages/modules/css/tw.css/src/typography/_text-indent.scss)
│   │   │   │   │   │   ├── [_text-overflow.scss](./packages/modules/css/tw.css/src/typography/_text-overflow.scss)
│   │   │   │   │   │   ├── [_text-transform.scss](./packages/modules/css/tw.css/src/typography/_text-transform.scss)
│   │   │   │   │   │   ├── [_text-underline-offset.scss](./packages/modules/css/tw.css/src/typography/_text-underline-offset.scss)
│   │   │   │   │   │   ├── [_text-wrap.scss](./packages/modules/css/tw.css/src/typography/_text-wrap.scss)
│   │   │   │   │   │   ├── [_vertical-align.scss](./packages/modules/css/tw.css/src/typography/_vertical-align.scss)
│   │   │   │   │   │   ├── [_white-space.scss](./packages/modules/css/tw.css/src/typography/_white-space.scss)
│   │   │   │   │   │   └── [_word-break.scss](./packages/modules/css/tw.css/src/typography/_word-break.scss)
│   │   │   │   │   ├── [tailwind.lite.scss](./packages/modules/css/tw.css/src/tailwind.lite.scss)
│   │   │   │   │   ├── [tailwind.micro.scss](./packages/modules/css/tw.css/src/tailwind.micro.scss)
│   │   │   │   │   ├── [tailwind.nano.scss](./packages/modules/css/tw.css/src/tailwind.nano.scss)
│   │   │   │   │   ├── [tailwind.scss](./packages/modules/css/tw.css/src/tailwind.scss)
│   │   │   │   │   └── [tailwind.standard.scss](./packages/modules/css/tw.css/src/tailwind.standard.scss)
│   │   │   │   ├── [AGENTS.md](./packages/modules/css/tw.css/AGENTS.md)
│   │   │   │   ├── [metadata.schema.json](./packages/modules/css/tw.css/metadata.schema.json)
│   │   │   │   ├── [package.json](./packages/modules/css/tw.css/package.json)
│   │   │   │   ├── [README.md](./packages/modules/css/tw.css/README.md)
│   │   │   │   └── [tsconfig.json](./packages/modules/css/tw.css/tsconfig.json)
│   │   │   └── [README.md](./packages/modules/css/README.md)
│   │   ├── frontend/
│   │   │   ├── native/
│   │   │   │   ├── src/
│   │   │   │   │   ├── battery/
│   │   │   │   │   │   ├── [battery.ts](./packages/modules/frontend/native/src/battery/battery.ts)
│   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/native/src/battery/index.ts)
│   │   │   │   │   ├── boardcast-channel/
│   │   │   │   │   │   ├── [boardcast-channel.test.ts](./packages/modules/frontend/native/src/boardcast-channel/boardcast-channel.test.ts)
│   │   │   │   │   │   ├── [boardcast-channel.ts](./packages/modules/frontend/native/src/boardcast-channel/boardcast-channel.ts)
│   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/native/src/boardcast-channel/index.ts)
│   │   │   │   │   ├── clipboard/
│   │   │   │   │   │   ├── [clipboard.test.ts](./packages/modules/frontend/native/src/clipboard/clipboard.test.ts)
│   │   │   │   │   │   ├── [clipboard.ts](./packages/modules/frontend/native/src/clipboard/clipboard.ts)
│   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/native/src/clipboard/index.ts)
│   │   │   │   │   ├── console/
│   │   │   │   │   │   ├── [console.test.ts](./packages/modules/frontend/native/src/console/console.test.ts)
│   │   │   │   │   │   ├── [console.ts](./packages/modules/frontend/native/src/console/console.ts)
│   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/native/src/console/index.ts)
│   │   │   │   │   ├── cookie/
│   │   │   │   │   │   ├── [cookie.ts](./packages/modules/frontend/native/src/cookie/cookie.ts)
│   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/native/src/cookie/index.ts)
│   │   │   │   │   ├── geolocation/
│   │   │   │   │   │   ├── [geolocation.ts](./packages/modules/frontend/native/src/geolocation/geolocation.ts)
│   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/native/src/geolocation/index.ts)
│   │   │   │   │   ├── indexeddb/
│   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/native/src/indexeddb/index.ts)
│   │   │   │   │   │   ├── [indexeddb.test.ts](./packages/modules/frontend/native/src/indexeddb/indexeddb.test.ts)
│   │   │   │   │   │   └── [indexeddb.ts](./packages/modules/frontend/native/src/indexeddb/indexeddb.ts)
│   │   │   │   │   ├── scroll/
│   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/native/src/scroll/index.ts)
│   │   │   │   │   │   └── [scroll.ts](./packages/modules/frontend/native/src/scroll/scroll.ts)
│   │   │   │   │   ├── share/
│   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/native/src/share/index.ts)
│   │   │   │   │   │   ├── [share.ssr.test.ts](./packages/modules/frontend/native/src/share/share.ssr.test.ts)
│   │   │   │   │   │   ├── [share.test.ts](./packages/modules/frontend/native/src/share/share.test.ts)
│   │   │   │   │   │   └── [share.ts](./packages/modules/frontend/native/src/share/share.ts)
│   │   │   │   │   ├── storage/
│   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/native/src/storage/index.ts)
│   │   │   │   │   │   ├── [storage.ssr.test.ts](./packages/modules/frontend/native/src/storage/storage.ssr.test.ts)
│   │   │   │   │   │   ├── [storage.test.ts](./packages/modules/frontend/native/src/storage/storage.test.ts)
│   │   │   │   │   │   └── [storage.ts](./packages/modules/frontend/native/src/storage/storage.ts)
│   │   │   │   │   └── [index.ts](./packages/modules/frontend/native/src/index.ts)
│   │   │   │   ├── [eslint.config.mts](./packages/modules/frontend/native/eslint.config.mts)
│   │   │   │   ├── [jest.config.ts](./packages/modules/frontend/native/jest.config.ts)
│   │   │   │   ├── [jest.setup.ts](./packages/modules/frontend/native/jest.setup.ts)
│   │   │   │   ├── [package.json](./packages/modules/frontend/native/package.json)
│   │   │   │   ├── [README.md](./packages/modules/frontend/native/README.md)
│   │   │   │   ├── [tsconfig.build.json](./packages/modules/frontend/native/tsconfig.build.json)
│   │   │   │   └── [tsconfig.json](./packages/modules/frontend/native/tsconfig.json)
│   │   │   ├── react/
│   │   │   │   ├── src/
│   │   │   │   │   ├── contexts/
│   │   │   │   │   │   ├── [LanguageContext.tsx](./packages/modules/frontend/react/src/contexts/LanguageContext.tsx)
│   │   │   │   │   │   ├── [ModalContext.tsx](./packages/modules/frontend/react/src/contexts/ModalContext.tsx)
│   │   │   │   │   │   ├── [NotificationContext.tsx](./packages/modules/frontend/react/src/contexts/NotificationContext.tsx)
│   │   │   │   │   │   ├── [SettingsContext.tsx](./packages/modules/frontend/react/src/contexts/SettingsContext.tsx)
│   │   │   │   │   │   ├── [TelegramContext.tsx](./packages/modules/frontend/react/src/contexts/TelegramContext.tsx)
│   │   │   │   │   │   ├── [ThemeContext.tsx](./packages/modules/frontend/react/src/contexts/ThemeContext.tsx)
│   │   │   │   │   │   └── [TonWalletContext.tsx](./packages/modules/frontend/react/src/contexts/TonWalletContext.tsx)
│   │   │   │   │   ├── hooks/
│   │   │   │   │   │   ├── battery/
│   │   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/react/src/hooks/battery/index.ts)
│   │   │   │   │   │   │   └── [use-battery.ts](./packages/modules/frontend/react/src/hooks/battery/use-battery.ts)
│   │   │   │   │   │   ├── boolean/
│   │   │   │   │   │   │   ├── [use-boolean.tsx](./packages/modules/frontend/react/src/hooks/boolean/use-boolean.tsx)
│   │   │   │   │   │   │   └── [use-toggle.tsx](./packages/modules/frontend/react/src/hooks/boolean/use-toggle.tsx)
│   │   │   │   │   │   ├── chess/
│   │   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/react/src/hooks/chess/index.ts)
│   │   │   │   │   │   │   └── [use-stockfish.ts](./packages/modules/frontend/react/src/hooks/chess/use-stockfish.ts)
│   │   │   │   │   │   ├── clipboard/
│   │   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/react/src/hooks/clipboard/index.ts)
│   │   │   │   │   │   │   └── [use-clipboard.ts](./packages/modules/frontend/react/src/hooks/clipboard/use-clipboard.ts)
│   │   │   │   │   │   ├── events/
│   │   │   │   │   │   │   ├── [use-keyboard.tsx](./packages/modules/frontend/react/src/hooks/events/use-keyboard.tsx)
│   │   │   │   │   │   │   ├── [use-media-query.tsx](./packages/modules/frontend/react/src/hooks/events/use-media-query.tsx)
│   │   │   │   │   │   │   ├── [use-resize.tsx](./packages/modules/frontend/react/src/hooks/events/use-resize.tsx)
│   │   │   │   │   │   │   └── [use-scroll.tsx](./packages/modules/frontend/react/src/hooks/events/use-scroll.tsx)
│   │   │   │   │   │   ├── geolocation/
│   │   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/react/src/hooks/geolocation/index.ts)
│   │   │   │   │   │   │   └── [use-geolocation.ts](./packages/modules/frontend/react/src/hooks/geolocation/use-geolocation.ts)
│   │   │   │   │   │   ├── info/
│   │   │   │   │   │   │   ├── [use-browser.tsx](./packages/modules/frontend/react/src/hooks/info/use-browser.tsx)
│   │   │   │   │   │   │   ├── [use-dark-mode.ts](./packages/modules/frontend/react/src/hooks/info/use-dark-mode.ts)
│   │   │   │   │   │   │   ├── [use-language.tsx](./packages/modules/frontend/react/src/hooks/info/use-language.tsx)
│   │   │   │   │   │   │   └── [use-screen.tsx](./packages/modules/frontend/react/src/hooks/info/use-screen.tsx)
│   │   │   │   │   │   ├── navigator/
│   │   │   │   │   │   │   ├── [use-bluetooth.tsx](./packages/modules/frontend/react/src/hooks/navigator/use-bluetooth.tsx)
│   │   │   │   │   │   │   └── [use-camera.tsx](./packages/modules/frontend/react/src/hooks/navigator/use-camera.tsx)
│   │   │   │   │   │   ├── network/
│   │   │   │   │   │   │   ├── [use-fetch.tsx](./packages/modules/frontend/react/src/hooks/network/use-fetch.tsx)
│   │   │   │   │   │   │   └── [use-online.tsx](./packages/modules/frontend/react/src/hooks/network/use-online.tsx)
│   │   │   │   │   │   ├── ssr/
│   │   │   │   │   │   │   └── [use-isomorphic-layout-effect.tsx](./packages/modules/frontend/react/src/hooks/ssr/use-isomorphic-layout-effect.tsx)
│   │   │   │   │   │   ├── storage/
│   │   │   │   │   │   │   ├── [index.ts](./packages/modules/frontend/react/src/hooks/storage/index.ts)
│   │   │   │   │   │   │   ├── [use-indexed-db.ts](./packages/modules/frontend/react/src/hooks/storage/use-indexed-db.ts)
│   │   │   │   │   │   │   └── [use-storage.ts](./packages/modules/frontend/react/src/hooks/storage/use-storage.ts)
│   │   │   │   │   │   └── time/
│   │   │   │   │   │   │   ├── [use-countdown.tsx](./packages/modules/frontend/react/src/hooks/time/use-countdown.tsx)
│   │   │   │   │   │   │   ├── [use-debounce.ts](./packages/modules/frontend/react/src/hooks/time/use-debounce.ts)
│   │   │   │   │   │   │   ├── [use-interval.tsx](./packages/modules/frontend/react/src/hooks/time/use-interval.tsx)
│   │   │   │   │   │   │   └── [use-timeout.tsx](./packages/modules/frontend/react/src/hooks/time/use-timeout.tsx)
│   │   │   │   │   └── [index.ts](./packages/modules/frontend/react/src/index.ts)
│   │   │   │   ├── [eslint.config.mts](./packages/modules/frontend/react/eslint.config.mts)
│   │   │   │   ├── [jest.config.ts](./packages/modules/frontend/react/jest.config.ts)
│   │   │   │   ├── [package.json](./packages/modules/frontend/react/package.json)
│   │   │   │   ├── [tsconfig.build.json](./packages/modules/frontend/react/tsconfig.build.json)
│   │   │   │   └── [tsconfig.json](./packages/modules/frontend/react/tsconfig.json)
│   │   │   ├── solid/
│   │   │   │   ├── src/
│   │   │   │   │   ├── contexts/
│   │   │   │   │   │   ├── [LanguageContext.tsx](./packages/modules/frontend/solid/src/contexts/LanguageContext.tsx)
│   │   │   │   │   │   ├── [ModalContext.tsx](./packages/modules/frontend/solid/src/contexts/ModalContext.tsx)
│   │   │   │   │   │   ├── [NotificationContext.tsx](./packages/modules/frontend/solid/src/contexts/NotificationContext.tsx)
│   │   │   │   │   │   ├── [SettingsContext.tsx](./packages/modules/frontend/solid/src/contexts/SettingsContext.tsx)
│   │   │   │   │   │   ├── [TelegramContext.tsx](./packages/modules/frontend/solid/src/contexts/TelegramContext.tsx)
│   │   │   │   │   │   ├── [ThemeContext.tsx](./packages/modules/frontend/solid/src/contexts/ThemeContext.tsx)
│   │   │   │   │   │   └── [TonWalletContext.tsx](./packages/modules/frontend/solid/src/contexts/TonWalletContext.tsx)
│   │   │   │   │   ├── primitives/
│   │   │   │   │   │   ├── battery/
│   │   │   │   │   │   │   ├── [create-battery.tsx](./packages/modules/frontend/solid/src/primitives/battery/create-battery.tsx)
│   │   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/solid/src/primitives/battery/index.ts)
│   │   │   │   │   │   ├── boolean/
│   │   │   │   │   │   │   ├── [create-boolean.tsx](./packages/modules/frontend/solid/src/primitives/boolean/create-boolean.tsx)
│   │   │   │   │   │   │   └── [create-toggle.tsx](./packages/modules/frontend/solid/src/primitives/boolean/create-toggle.tsx)
│   │   │   │   │   │   ├── chess/
│   │   │   │   │   │   │   ├── [create-stockfish.ts](./packages/modules/frontend/solid/src/primitives/chess/create-stockfish.ts)
│   │   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/solid/src/primitives/chess/index.ts)
│   │   │   │   │   │   ├── clipboard/
│   │   │   │   │   │   │   ├── [create-clipboard.tsx](./packages/modules/frontend/solid/src/primitives/clipboard/create-clipboard.tsx)
│   │   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/solid/src/primitives/clipboard/index.ts)
│   │   │   │   │   │   ├── events/
│   │   │   │   │   │   │   ├── [create-keyboard.tsx](./packages/modules/frontend/solid/src/primitives/events/create-keyboard.tsx)
│   │   │   │   │   │   │   ├── [create-media-query.tsx](./packages/modules/frontend/solid/src/primitives/events/create-media-query.tsx)
│   │   │   │   │   │   │   ├── [create-resize.tsx](./packages/modules/frontend/solid/src/primitives/events/create-resize.tsx)
│   │   │   │   │   │   │   └── [create-scroll.tsx](./packages/modules/frontend/solid/src/primitives/events/create-scroll.tsx)
│   │   │   │   │   │   ├── geolocation/
│   │   │   │   │   │   │   ├── [create-geolocation.tsx](./packages/modules/frontend/solid/src/primitives/geolocation/create-geolocation.tsx)
│   │   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/solid/src/primitives/geolocation/index.ts)
│   │   │   │   │   │   ├── info/
│   │   │   │   │   │   │   ├── [create-browser.tsx](./packages/modules/frontend/solid/src/primitives/info/create-browser.tsx)
│   │   │   │   │   │   │   ├── [create-dark-mode.ts](./packages/modules/frontend/solid/src/primitives/info/create-dark-mode.ts)
│   │   │   │   │   │   │   ├── [create-language.tsx](./packages/modules/frontend/solid/src/primitives/info/create-language.tsx)
│   │   │   │   │   │   │   └── [create-screen.tsx](./packages/modules/frontend/solid/src/primitives/info/create-screen.tsx)
│   │   │   │   │   │   ├── navigator/
│   │   │   │   │   │   │   ├── [create-bluetooth.tsx](./packages/modules/frontend/solid/src/primitives/navigator/create-bluetooth.tsx)
│   │   │   │   │   │   │   └── [create-camera.tsx](./packages/modules/frontend/solid/src/primitives/navigator/create-camera.tsx)
│   │   │   │   │   │   ├── network/
│   │   │   │   │   │   │   ├── [create-fetch.tsx](./packages/modules/frontend/solid/src/primitives/network/create-fetch.tsx)
│   │   │   │   │   │   │   └── [create-online.tsx](./packages/modules/frontend/solid/src/primitives/network/create-online.tsx)
│   │   │   │   │   │   ├── ssr/
│   │   │   │   │   │   │   └── [create-isomorphic-layout-effect.tsx](./packages/modules/frontend/solid/src/primitives/ssr/create-isomorphic-layout-effect.tsx)
│   │   │   │   │   │   ├── storage/
│   │   │   │   │   │   │   ├── [create-indexed-db.ts](./packages/modules/frontend/solid/src/primitives/storage/create-indexed-db.ts)
│   │   │   │   │   │   │   ├── [create-storage.tsx](./packages/modules/frontend/solid/src/primitives/storage/create-storage.tsx)
│   │   │   │   │   │   │   └── [index.ts](./packages/modules/frontend/solid/src/primitives/storage/index.ts)
│   │   │   │   │   │   └── time/
│   │   │   │   │   │   │   ├── [create-countdown.tsx](./packages/modules/frontend/solid/src/primitives/time/create-countdown.tsx)
│   │   │   │   │   │   │   ├── [create-debounce.ts](./packages/modules/frontend/solid/src/primitives/time/create-debounce.ts)
│   │   │   │   │   │   │   ├── [create-interval.tsx](./packages/modules/frontend/solid/src/primitives/time/create-interval.tsx)
│   │   │   │   │   │   │   └── [create-timeout.tsx](./packages/modules/frontend/solid/src/primitives/time/create-timeout.tsx)
│   │   │   │   │   └── [index.ts](./packages/modules/frontend/solid/src/index.ts)
│   │   │   │   ├── [eslint.config.mts](./packages/modules/frontend/solid/eslint.config.mts)
│   │   │   │   ├── [jest.config.ts](./packages/modules/frontend/solid/jest.config.ts)
│   │   │   │   ├── [package.json](./packages/modules/frontend/solid/package.json)
│   │   │   │   ├── [tsconfig.build.json](./packages/modules/frontend/solid/tsconfig.build.json)
│   │   │   │   └── [tsconfig.json](./packages/modules/frontend/solid/tsconfig.json)
│   │   │   └── [README.md](./packages/modules/frontend/README.md)
│   │   ├── lodash/
│   │   │   ├── core/
│   │   │   │   ├── c/
│   │   │   │   │   ├── src/
│   │   │   │   │   │   ├── [array.c](./packages/modules/lodash/core/c/src/array.c)
│   │   │   │   │   │   ├── [collection.c](./packages/modules/lodash/core/c/src/collection.c)
│   │   │   │   │   │   ├── [date.c](./packages/modules/lodash/core/c/src/date.c)
│   │   │   │   │   │   ├── [function.c](./packages/modules/lodash/core/c/src/function.c)
│   │   │   │   │   │   ├── [lang.c](./packages/modules/lodash/core/c/src/lang.c)
│   │   │   │   │   │   ├── [lodash.h](./packages/modules/lodash/core/c/src/lodash.h)
│   │   │   │   │   │   ├── [math.c](./packages/modules/lodash/core/c/src/math.c)
│   │   │   │   │   │   ├── [number.c](./packages/modules/lodash/core/c/src/number.c)
│   │   │   │   │   │   ├── [object.c](./packages/modules/lodash/core/c/src/object.c)
│   │   │   │   │   │   ├── [seq.c](./packages/modules/lodash/core/c/src/seq.c)
│   │   │   │   │   │   ├── [string.c](./packages/modules/lodash/core/c/src/string.c)
│   │   │   │   │   │   └── [util.c](./packages/modules/lodash/core/c/src/util.c)
│   │   │   │   │   ├── [Makefile](./packages/modules/lodash/core/c/Makefile)
│   │   │   │   │   └── [README.md](./packages/modules/lodash/core/c/README.md)
│   │   │   │   ├── cpp/
│   │   │   │   │   ├── src/
│   │   │   │   │   │   ├── [array.cpp](./packages/modules/lodash/core/cpp/src/array.cpp)
│   │   │   │   │   │   ├── [collection.cpp](./packages/modules/lodash/core/cpp/src/collection.cpp)
│   │   │   │   │   │   ├── [date.cpp](./packages/modules/lodash/core/cpp/src/date.cpp)
│   │   │   │   │   │   ├── [function.cpp](./packages/modules/lodash/core/cpp/src/function.cpp)
│   │   │   │   │   │   ├── [lang.cpp](./packages/modules/lodash/core/cpp/src/lang.cpp)
│   │   │   │   │   │   ├── [lodash.hpp](./packages/modules/lodash/core/cpp/src/lodash.hpp)
│   │   │   │   │   │   ├── [math.cpp](./packages/modules/lodash/core/cpp/src/math.cpp)
│   │   │   │   │   │   ├── [number.cpp](./packages/modules/lodash/core/cpp/src/number.cpp)
│   │   │   │   │   │   ├── [object.cpp](./packages/modules/lodash/core/cpp/src/object.cpp)
│   │   │   │   │   │   ├── [seq.cpp](./packages/modules/lodash/core/cpp/src/seq.cpp)
│   │   │   │   │   │   ├── [string.cpp](./packages/modules/lodash/core/cpp/src/string.cpp)
│   │   │   │   │   │   └── [util.cpp](./packages/modules/lodash/core/cpp/src/util.cpp)
│   │   │   │   │   ├── [Makefile](./packages/modules/lodash/core/cpp/Makefile)
│   │   │   │   │   └── [README.md](./packages/modules/lodash/core/cpp/README.md)
│   │   │   │   ├── go/
│   │   │   │   │   ├── core/
│   │   │   │   │   │   ├── array/
│   │   │   │   │   │   │   ├── [array.go](./packages/modules/lodash/core/go/core/array/array.go)
│   │   │   │   │   │   │   └── [array_test.go](./packages/modules/lodash/core/go/core/array/array_test.go)
│   │   │   │   │   │   ├── collection/
│   │   │   │   │   │   │   ├── [collection.go](./packages/modules/lodash/core/go/core/collection/collection.go)
│   │   │   │   │   │   │   └── [collection_test.go](./packages/modules/lodash/core/go/core/collection/collection_test.go)
│   │   │   │   │   │   ├── date/
│   │   │   │   │   │   │   ├── [date.go](./packages/modules/lodash/core/go/core/date/date.go)
│   │   │   │   │   │   │   └── [date_test.go](./packages/modules/lodash/core/go/core/date/date_test.go)
│   │   │   │   │   │   ├── function/
│   │   │   │   │   │   │   ├── [function.go](./packages/modules/lodash/core/go/core/function/function.go)
│   │   │   │   │   │   │   └── [function_test.go](./packages/modules/lodash/core/go/core/function/function_test.go)
│   │   │   │   │   │   ├── lang/
│   │   │   │   │   │   │   ├── [lang.go](./packages/modules/lodash/core/go/core/lang/lang.go)
│   │   │   │   │   │   │   └── [lang_test.go](./packages/modules/lodash/core/go/core/lang/lang_test.go)
│   │   │   │   │   │   ├── math/
│   │   │   │   │   │   │   ├── [math.go](./packages/modules/lodash/core/go/core/math/math.go)
│   │   │   │   │   │   │   └── [math_test.go](./packages/modules/lodash/core/go/core/math/math_test.go)
│   │   │   │   │   │   ├── number/
│   │   │   │   │   │   │   ├── [number.go](./packages/modules/lodash/core/go/core/number/number.go)
│   │   │   │   │   │   │   └── [number_test.go](./packages/modules/lodash/core/go/core/number/number_test.go)
│   │   │   │   │   │   ├── object/
│   │   │   │   │   │   │   ├── [object.go](./packages/modules/lodash/core/go/core/object/object.go)
│   │   │   │   │   │   │   └── [object_test.go](./packages/modules/lodash/core/go/core/object/object_test.go)
│   │   │   │   │   │   ├── string/
│   │   │   │   │   │   │   ├── [string.go](./packages/modules/lodash/core/go/core/string/string.go)
│   │   │   │   │   │   │   └── [string_test.go](./packages/modules/lodash/core/go/core/string/string_test.go)
│   │   │   │   │   │   └── util/
│   │   │   │   │   │   │   ├── [util.go](./packages/modules/lodash/core/go/core/util/util.go)
│   │   │   │   │   │   │   └── [util_test.go](./packages/modules/lodash/core/go/core/util/util_test.go)
│   │   │   │   │   ├── [go.mod](./packages/modules/lodash/core/go/go.mod)
│   │   │   │   │   ├── [LICENSE](./packages/modules/lodash/core/go/LICENSE)
│   │   │   │   │   ├── [main.go](./packages/modules/lodash/core/go/main.go)
│   │   │   │   │   ├── [Makefile](./packages/modules/lodash/core/go/Makefile)
│   │   │   │   │   └── [README.md](./packages/modules/lodash/core/go/README.md)
│   │   │   │   ├── kotlin/
│   │   │   │   │   ├── src/
│   │   │   │   │   │   ├── main/
│   │   │   │   │   │   │   └── kotlin/
│   │   │   │   │   │   │   │   └── lodash/
│   │   │   │   │   │   │   │       ├── [array.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/array.kt)
│   │   │   │   │   │   │   │       ├── [collection.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/collection.kt)
│   │   │   │   │   │   │   │       ├── [date.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/date.kt)
│   │   │   │   │   │   │   │       ├── [function.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/function.kt)
│   │   │   │   │   │   │   │       ├── [lang.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/lang.kt)
│   │   │   │   │   │   │   │       ├── [math.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/math.kt)
│   │   │   │   │   │   │   │       ├── [number.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/number.kt)
│   │   │   │   │   │   │   │       ├── [object.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/object.kt)
│   │   │   │   │   │   │   │       ├── [seq.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/seq.kt)
│   │   │   │   │   │   │   │       ├── [string.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/string.kt)
│   │   │   │   │   │   │   │       └── [util.kt](./packages/modules/lodash/core/kotlin/src/main/kotlin/lodash/util.kt)
│   │   │   │   │   │   └── test/
│   │   │   │   │   │   │   └── kotlin/
│   │   │   │   │   │   │       └── lodash/
│   │   │   │   │   │   │           ├── [ArrayTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/ArrayTest.kt)
│   │   │   │   │   │   │           ├── [CollectionTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/CollectionTest.kt)
│   │   │   │   │   │   │           ├── [DateTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/DateTest.kt)
│   │   │   │   │   │   │           ├── [FunctionTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/FunctionTest.kt)
│   │   │   │   │   │   │           ├── [LangTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/LangTest.kt)
│   │   │   │   │   │   │           ├── [MathTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/MathTest.kt)
│   │   │   │   │   │   │           ├── [NumberTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/NumberTest.kt)
│   │   │   │   │   │   │           ├── [ObjectTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/ObjectTest.kt)
│   │   │   │   │   │   │           ├── [SeqTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/SeqTest.kt)
│   │   │   │   │   │   │           ├── [StringTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/StringTest.kt)
│   │   │   │   │   │   │           └── [UtilTest.kt](./packages/modules/lodash/core/kotlin/src/test/kotlin/lodash/UtilTest.kt)
│   │   │   │   │   ├── [build.gradle.kts](./packages/modules/lodash/core/kotlin/build.gradle.kts)
│   │   │   │   │   ├── [gradle.lockfile](./packages/modules/lodash/core/kotlin/gradle.lockfile)
│   │   │   │   │   ├── [Makefile](./packages/modules/lodash/core/kotlin/Makefile)
│   │   │   │   │   ├── [README.md](./packages/modules/lodash/core/kotlin/README.md)
│   │   │   │   │   └── [settings.gradle.kts](./packages/modules/lodash/core/kotlin/settings.gradle.kts)
│   │   │   │   ├── python/
│   │   │   │   │   ├── libs/
│   │   │   │   │   │   ├── [__init__.py](./packages/modules/lodash/core/python/libs/__init__.py)
│   │   │   │   │   │   ├── [array.py](./packages/modules/lodash/core/python/libs/array.py)
│   │   │   │   │   │   ├── [collection.py](./packages/modules/lodash/core/python/libs/collection.py)
│   │   │   │   │   │   ├── [date.py](./packages/modules/lodash/core/python/libs/date.py)
│   │   │   │   │   │   ├── [function.py](./packages/modules/lodash/core/python/libs/function.py)
│   │   │   │   │   │   ├── [lang.py](./packages/modules/lodash/core/python/libs/lang.py)
│   │   │   │   │   │   ├── [math.py](./packages/modules/lodash/core/python/libs/math.py)
│   │   │   │   │   │   ├── [number.py](./packages/modules/lodash/core/python/libs/number.py)
│   │   │   │   │   │   ├── [object.py](./packages/modules/lodash/core/python/libs/object.py)
│   │   │   │   │   │   ├── [string.py](./packages/modules/lodash/core/python/libs/string.py)
│   │   │   │   │   │   └── [util.py](./packages/modules/lodash/core/python/libs/util.py)
│   │   │   │   │   ├── tests/
│   │   │   │   │   │   ├── [array.test.py](./packages/modules/lodash/core/python/tests/array.test.py)
│   │   │   │   │   │   ├── [collection.test.py](./packages/modules/lodash/core/python/tests/collection.test.py)
│   │   │   │   │   │   ├── [date.test.py](./packages/modules/lodash/core/python/tests/date.test.py)
│   │   │   │   │   │   ├── [function.test.py](./packages/modules/lodash/core/python/tests/function.test.py)
│   │   │   │   │   │   ├── [lang.test.py](./packages/modules/lodash/core/python/tests/lang.test.py)
│   │   │   │   │   │   ├── [math.test.py](./packages/modules/lodash/core/python/tests/math.test.py)
│   │   │   │   │   │   ├── [number.test.py](./packages/modules/lodash/core/python/tests/number.test.py)
│   │   │   │   │   │   ├── [object.test.py](./packages/modules/lodash/core/python/tests/object.test.py)
│   │   │   │   │   │   ├── [string.test.py](./packages/modules/lodash/core/python/tests/string.test.py)
│   │   │   │   │   │   └── [util.test.py](./packages/modules/lodash/core/python/tests/util.test.py)
│   │   │   │   │   ├── [main.py](./packages/modules/lodash/core/python/main.py)
│   │   │   │   │   ├── [Makefile](./packages/modules/lodash/core/python/Makefile)
│   │   │   │   │   ├── [pyproject.toml](./packages/modules/lodash/core/python/pyproject.toml)
│   │   │   │   │   ├── [README.md](./packages/modules/lodash/core/python/README.md)
│   │   │   │   │   └── [uv.lock](./packages/modules/lodash/core/python/uv.lock)
│   │   │   │   ├── rust/
│   │   │   │   │   ├── src/
│   │   │   │   │   │   ├── core/
│   │   │   │   │   │   │   ├── [array.rs](./packages/modules/lodash/core/rust/src/core/array.rs)
│   │   │   │   │   │   │   ├── [collection.rs](./packages/modules/lodash/core/rust/src/core/collection.rs)
│   │   │   │   │   │   │   ├── [date.rs](./packages/modules/lodash/core/rust/src/core/date.rs)
│   │   │   │   │   │   │   ├── [function.rs](./packages/modules/lodash/core/rust/src/core/function.rs)
│   │   │   │   │   │   │   ├── [lang.rs](./packages/modules/lodash/core/rust/src/core/lang.rs)
│   │   │   │   │   │   │   ├── [math.rs](./packages/modules/lodash/core/rust/src/core/math.rs)
│   │   │   │   │   │   │   ├── [mod.rs](./packages/modules/lodash/core/rust/src/core/mod.rs)
│   │   │   │   │   │   │   ├── [number.rs](./packages/modules/lodash/core/rust/src/core/number.rs)
│   │   │   │   │   │   │   ├── [object.rs](./packages/modules/lodash/core/rust/src/core/object.rs)
│   │   │   │   │   │   │   ├── [seq.rs](./packages/modules/lodash/core/rust/src/core/seq.rs)
│   │   │   │   │   │   │   ├── [string.rs](./packages/modules/lodash/core/rust/src/core/string.rs)
│   │   │   │   │   │   │   └── [util.rs](./packages/modules/lodash/core/rust/src/core/util.rs)
│   │   │   │   │   │   ├── web/
│   │   │   │   │   │   │   ├── [array.rs](./packages/modules/lodash/core/rust/src/web/array.rs)
│   │   │   │   │   │   │   ├── [collection.rs](./packages/modules/lodash/core/rust/src/web/collection.rs)
│   │   │   │   │   │   │   ├── [date.rs](./packages/modules/lodash/core/rust/src/web/date.rs)
│   │   │   │   │   │   │   ├── [function.rs](./packages/modules/lodash/core/rust/src/web/function.rs)
│   │   │   │   │   │   │   ├── [lang.rs](./packages/modules/lodash/core/rust/src/web/lang.rs)
│   │   │   │   │   │   │   ├── [math.rs](./packages/modules/lodash/core/rust/src/web/math.rs)
│   │   │   │   │   │   │   ├── [mod.rs](./packages/modules/lodash/core/rust/src/web/mod.rs)
│   │   │   │   │   │   │   ├── [number.rs](./packages/modules/lodash/core/rust/src/web/number.rs)
│   │   │   │   │   │   │   ├── [object.rs](./packages/modules/lodash/core/rust/src/web/object.rs)
│   │   │   │   │   │   │   ├── [seq.rs](./packages/modules/lodash/core/rust/src/web/seq.rs)
│   │   │   │   │   │   │   ├── [string.rs](./packages/modules/lodash/core/rust/src/web/string.rs)
│   │   │   │   │   │   │   └── [util.rs](./packages/modules/lodash/core/rust/src/web/util.rs)
│   │   │   │   │   │   └── [lib.rs](./packages/modules/lodash/core/rust/src/lib.rs)
│   │   │   │   │   ├── [Cargo.lock](./packages/modules/lodash/core/rust/Cargo.lock)
│   │   │   │   │   ├── [Cargo.toml](./packages/modules/lodash/core/rust/Cargo.toml)
│   │   │   │   │   ├── [LICENSE](./packages/modules/lodash/core/rust/LICENSE)
│   │   │   │   │   ├── [Makefile](./packages/modules/lodash/core/rust/Makefile)
│   │   │   │   │   └── [README.md](./packages/modules/lodash/core/rust/README.md)
│   │   │   │   ├── swift/
│   │   │   │   │   ├── src/
│   │   │   │   │   │   ├── [array.swift](./packages/modules/lodash/core/swift/src/array.swift)
│   │   │   │   │   │   ├── [collection.swift](./packages/modules/lodash/core/swift/src/collection.swift)
│   │   │   │   │   │   ├── [date.swift](./packages/modules/lodash/core/swift/src/date.swift)
│   │   │   │   │   │   ├── [function.swift](./packages/modules/lodash/core/swift/src/function.swift)
│   │   │   │   │   │   ├── [lang.swift](./packages/modules/lodash/core/swift/src/lang.swift)
│   │   │   │   │   │   ├── [math.swift](./packages/modules/lodash/core/swift/src/math.swift)
│   │   │   │   │   │   ├── [number.swift](./packages/modules/lodash/core/swift/src/number.swift)
│   │   │   │   │   │   ├── [object.swift](./packages/modules/lodash/core/swift/src/object.swift)
│   │   │   │   │   │   ├── [seq.swift](./packages/modules/lodash/core/swift/src/seq.swift)
│   │   │   │   │   │   ├── [string.swift](./packages/modules/lodash/core/swift/src/string.swift)
│   │   │   │   │   │   └── [util.swift](./packages/modules/lodash/core/swift/src/util.swift)
│   │   │   │   │   └── [README.md](./packages/modules/lodash/core/swift/README.md)
│   │   │   │   ├── typescript/
│   │   │   │   │   ├── src/
│   │   │   │   │   │   ├── [array.ts](./packages/modules/lodash/core/typescript/src/array.ts)
│   │   │   │   │   │   ├── [collection.ts](./packages/modules/lodash/core/typescript/src/collection.ts)
│   │   │   │   │   │   ├── [date.ts](./packages/modules/lodash/core/typescript/src/date.ts)
│   │   │   │   │   │   ├── [function.ts](./packages/modules/lodash/core/typescript/src/function.ts)
│   │   │   │   │   │   ├── [index.ts](./packages/modules/lodash/core/typescript/src/index.ts)
│   │   │   │   │   │   ├── [lang.ts](./packages/modules/lodash/core/typescript/src/lang.ts)
│   │   │   │   │   │   ├── [math.ts](./packages/modules/lodash/core/typescript/src/math.ts)
│   │   │   │   │   │   ├── [number.ts](./packages/modules/lodash/core/typescript/src/number.ts)
│   │   │   │   │   │   ├── [object.ts](./packages/modules/lodash/core/typescript/src/object.ts)
│   │   │   │   │   │   ├── [seq.ts](./packages/modules/lodash/core/typescript/src/seq.ts)
│   │   │   │   │   │   ├── [string.ts](./packages/modules/lodash/core/typescript/src/string.ts)
│   │   │   │   │   │   └── [util.ts](./packages/modules/lodash/core/typescript/src/util.ts)
│   │   │   │   │   ├── tests/
│   │   │   │   │   │   ├── [array.test.ts](./packages/modules/lodash/core/typescript/tests/array.test.ts)
│   │   │   │   │   │   ├── [collection.test.ts](./packages/modules/lodash/core/typescript/tests/collection.test.ts)
│   │   │   │   │   │   ├── [date.test.ts](./packages/modules/lodash/core/typescript/tests/date.test.ts)
│   │   │   │   │   │   ├── [fake-indexeddb.d.ts](./packages/modules/lodash/core/typescript/tests/fake-indexeddb.d.ts)
│   │   │   │   │   │   ├── [function.test.ts](./packages/modules/lodash/core/typescript/tests/function.test.ts)
│   │   │   │   │   │   ├── [lang.test.ts](./packages/modules/lodash/core/typescript/tests/lang.test.ts)
│   │   │   │   │   │   ├── [math.test.ts](./packages/modules/lodash/core/typescript/tests/math.test.ts)
│   │   │   │   │   │   ├── [number.test.ts](./packages/modules/lodash/core/typescript/tests/number.test.ts)
│   │   │   │   │   │   ├── [object.test.ts](./packages/modules/lodash/core/typescript/tests/object.test.ts)
│   │   │   │   │   │   ├── [seq.test.ts](./packages/modules/lodash/core/typescript/tests/seq.test.ts)
│   │   │   │   │   │   ├── [string.test.ts](./packages/modules/lodash/core/typescript/tests/string.test.ts)
│   │   │   │   │   │   └── [util.test.ts](./packages/modules/lodash/core/typescript/tests/util.test.ts)
│   │   │   │   │   ├── [eslint.config.mts](./packages/modules/lodash/core/typescript/eslint.config.mts)
│   │   │   │   │   ├── [jest.config.ts](./packages/modules/lodash/core/typescript/jest.config.ts)
│   │   │   │   │   ├── [jest.setup.ts](./packages/modules/lodash/core/typescript/jest.setup.ts)
│   │   │   │   │   ├── [LICENSE](./packages/modules/lodash/core/typescript/LICENSE)
│   │   │   │   │   ├── [package.json](./packages/modules/lodash/core/typescript/package.json)
│   │   │   │   │   ├── [README.md](./packages/modules/lodash/core/typescript/README.md)
│   │   │   │   │   ├── [tsconfig.build.json](./packages/modules/lodash/core/typescript/tsconfig.build.json)
│   │   │   │   │   └── [tsconfig.json](./packages/modules/lodash/core/typescript/tsconfig.json)
│   │   │   │   ├── [README.md](./packages/modules/lodash/core/README.md)
│   │   │   │   └── [TREE.md](./packages/modules/lodash/core/TREE.md)
│   │   │   └── extensions/
│   │   │   │   ├── go/
│   │   │   │       ├── core/
│   │   │   │       │   ├── color/
│   │   │   │       │   │   ├── [color.go](./packages/modules/lodash/extensions/go/core/color/color.go)
│   │   │   │       │   │   └── [color_test.go](./packages/modules/lodash/extensions/go/core/color/color_test.go)
│   │   │   │       │   ├── convert/
│   │   │   │       │   │   ├── [convert.go](./packages/modules/lodash/extensions/go/core/convert/convert.go)
│   │   │   │       │   │   └── [convert_test.go](./packages/modules/lodash/extensions/go/core/convert/convert_test.go)
│   │   │   │       │   ├── date/
│   │   │   │       │   │   ├── [calendar.go](./packages/modules/lodash/extensions/go/core/date/calendar.go)
│   │   │   │       │   │   ├── [date_test.go](./packages/modules/lodash/extensions/go/core/date/date_test.go)
│   │   │   │       │   │   ├── [diff.go](./packages/modules/lodash/extensions/go/core/date/diff.go)
│   │   │   │       │   │   └── [format.go](./packages/modules/lodash/extensions/go/core/date/format.go)
│   │   │   │       │   ├── number/
│   │   │   │       │   │   ├── [base.go](./packages/modules/lodash/extensions/go/core/number/base.go)
│   │   │   │       │   │   ├── [format.go](./packages/modules/lodash/extensions/go/core/number/format.go)
│   │   │   │       │   │   ├── [number_test.go](./packages/modules/lodash/extensions/go/core/number/number_test.go)
│   │   │   │       │   │   └── [roman.go](./packages/modules/lodash/extensions/go/core/number/roman.go)
│   │   │   │       │   └── util/
│   │   │   │       │   │   ├── [try_catch.go](./packages/modules/lodash/extensions/go/core/util/try_catch.go)
│   │   │   │       │   │   └── [util_test.go](./packages/modules/lodash/extensions/go/core/util/util_test.go)
│   │   │   │       ├── [go.mod](./packages/modules/lodash/extensions/go/go.mod)
│   │   │   │       ├── [LICENSE](./packages/modules/lodash/extensions/go/LICENSE)
│   │   │   │       ├── [main.go](./packages/modules/lodash/extensions/go/main.go)
│   │   │   │       ├── [Makefile](./packages/modules/lodash/extensions/go/Makefile)
│   │   │   │       └── [README.md](./packages/modules/lodash/extensions/go/README.md)
│   │   │   │   ├── rust/
│   │   │   │       ├── src/
│   │   │   │       │   ├── core/
│   │   │   │       │   │   ├── [color.rs](./packages/modules/lodash/extensions/rust/src/core/color.rs)
│   │   │   │       │   │   ├── [date.rs](./packages/modules/lodash/extensions/rust/src/core/date.rs)
│   │   │   │       │   │   ├── [json.rs](./packages/modules/lodash/extensions/rust/src/core/json.rs)
│   │   │   │       │   │   ├── [mod.rs](./packages/modules/lodash/extensions/rust/src/core/mod.rs)
│   │   │   │       │   │   └── [number.rs](./packages/modules/lodash/extensions/rust/src/core/number.rs)
│   │   │   │       │   ├── web/
│   │   │   │       │   │   ├── [color.rs](./packages/modules/lodash/extensions/rust/src/web/color.rs)
│   │   │   │       │   │   ├── [date.rs](./packages/modules/lodash/extensions/rust/src/web/date.rs)
│   │   │   │       │   │   ├── [json.rs](./packages/modules/lodash/extensions/rust/src/web/json.rs)
│   │   │   │       │   │   ├── [mod.rs](./packages/modules/lodash/extensions/rust/src/web/mod.rs)
│   │   │   │       │   │   └── [number.rs](./packages/modules/lodash/extensions/rust/src/web/number.rs)
│   │   │   │       │   └── [lib.rs](./packages/modules/lodash/extensions/rust/src/lib.rs)
│   │   │   │       ├── [Cargo.lock](./packages/modules/lodash/extensions/rust/Cargo.lock)
│   │   │   │       ├── [Cargo.toml](./packages/modules/lodash/extensions/rust/Cargo.toml)
│   │   │   │       ├── [LICENSE](./packages/modules/lodash/extensions/rust/LICENSE)
│   │   │   │       ├── [Makefile](./packages/modules/lodash/extensions/rust/Makefile)
│   │   │   │       └── [README.md](./packages/modules/lodash/extensions/rust/README.md)
│   │   │   │   ├── typescript/
│   │   │   │       ├── src/
│   │   │   │       │   ├── array/
│   │   │   │       │   │   ├── __tests__/
│   │   │   │       │   │   │   └── [index.test.ts](./packages/modules/lodash/extensions/typescript/src/array/__tests__/index.test.ts)
│   │   │   │       │   │   └── [index.ts](./packages/modules/lodash/extensions/typescript/src/array/index.ts)
│   │   │   │       │   ├── date/
│   │   │   │       │   │   ├── __tests__/
│   │   │   │       │   │   │   ├── [calendar.test.ts](./packages/modules/lodash/extensions/typescript/src/date/__tests__/calendar.test.ts)
│   │   │   │       │   │   │   ├── [diff.test.ts](./packages/modules/lodash/extensions/typescript/src/date/__tests__/diff.test.ts)
│   │   │   │       │   │   │   ├── [format.test.ts](./packages/modules/lodash/extensions/typescript/src/date/__tests__/format.test.ts)
│   │   │   │       │   │   │   └── [index.test.ts](./packages/modules/lodash/extensions/typescript/src/date/__tests__/index.test.ts)
│   │   │   │       │   │   ├── [calendar.ts](./packages/modules/lodash/extensions/typescript/src/date/calendar.ts)
│   │   │   │       │   │   ├── [diff.ts](./packages/modules/lodash/extensions/typescript/src/date/diff.ts)
│   │   │   │       │   │   ├── [format.ts](./packages/modules/lodash/extensions/typescript/src/date/format.ts)
│   │   │   │       │   │   └── [index.ts](./packages/modules/lodash/extensions/typescript/src/date/index.ts)
│   │   │   │       │   ├── number/
│   │   │   │       │   │   ├── __tests__/
│   │   │   │       │   │   │   ├── [base.test.ts](./packages/modules/lodash/extensions/typescript/src/number/__tests__/base.test.ts)
│   │   │   │       │   │   │   ├── [format.test.ts](./packages/modules/lodash/extensions/typescript/src/number/__tests__/format.test.ts)
│   │   │   │       │   │   │   ├── [index.test.ts](./packages/modules/lodash/extensions/typescript/src/number/__tests__/index.test.ts)
│   │   │   │       │   │   │   ├── [range.test.ts](./packages/modules/lodash/extensions/typescript/src/number/__tests__/range.test.ts)
│   │   │   │       │   │   │   └── [roman.test.ts](./packages/modules/lodash/extensions/typescript/src/number/__tests__/roman.test.ts)
│   │   │   │       │   │   ├── [base.ts](./packages/modules/lodash/extensions/typescript/src/number/base.ts)
│   │   │   │       │   │   ├── [format.ts](./packages/modules/lodash/extensions/typescript/src/number/format.ts)
│   │   │   │       │   │   ├── [index.ts](./packages/modules/lodash/extensions/typescript/src/number/index.ts)
│   │   │   │       │   │   ├── [range.ts](./packages/modules/lodash/extensions/typescript/src/number/range.ts)
│   │   │   │       │   │   └── [roman.ts](./packages/modules/lodash/extensions/typescript/src/number/roman.ts)
│   │   │   │       │   ├── object/
│   │   │   │       │   │   ├── __tests__/
│   │   │   │       │   │   │   └── [json-to-schema.test.ts](./packages/modules/lodash/extensions/typescript/src/object/__tests__/json-to-schema.test.ts)
│   │   │   │       │   │   ├── [index.ts](./packages/modules/lodash/extensions/typescript/src/object/index.ts)
│   │   │   │       │   │   ├── [json-to-java.ts](./packages/modules/lodash/extensions/typescript/src/object/json-to-java.ts)
│   │   │   │       │   │   ├── [json-to-py.ts](./packages/modules/lodash/extensions/typescript/src/object/json-to-py.ts)
│   │   │   │       │   │   ├── [json-to-rs.ts](./packages/modules/lodash/extensions/typescript/src/object/json-to-rs.ts)
│   │   │   │       │   │   ├── [json-to-schema.ts](./packages/modules/lodash/extensions/typescript/src/object/json-to-schema.ts)
│   │   │   │       │   │   ├── [json-to-ts.ts](./packages/modules/lodash/extensions/typescript/src/object/json-to-ts.ts)
│   │   │   │       │   │   ├── [json-to-xml.ts](./packages/modules/lodash/extensions/typescript/src/object/json-to-xml.ts)
│   │   │   │       │   │   └── [json.ts](./packages/modules/lodash/extensions/typescript/src/object/json.ts)
│   │   │   │       │   ├── string/
│   │   │   │       │   │   ├── __tests__/
│   │   │   │       │   │   │   ├── [cmyk.test.ts](./packages/modules/lodash/extensions/typescript/src/string/__tests__/cmyk.test.ts)
│   │   │   │       │   │   │   ├── [hex.test.ts](./packages/modules/lodash/extensions/typescript/src/string/__tests__/hex.test.ts)
│   │   │   │       │   │   │   ├── [hsl.test.ts](./packages/modules/lodash/extensions/typescript/src/string/__tests__/hsl.test.ts)
│   │   │   │       │   │   │   ├── [index.test.ts](./packages/modules/lodash/extensions/typescript/src/string/__tests__/index.test.ts)
│   │   │   │       │   │   │   ├── [oklch.test.ts](./packages/modules/lodash/extensions/typescript/src/string/__tests__/oklch.test.ts)
│   │   │   │       │   │   │   └── [rgb.test.ts](./packages/modules/lodash/extensions/typescript/src/string/__tests__/rgb.test.ts)
│   │   │   │       │   │   ├── [cmyk.ts](./packages/modules/lodash/extensions/typescript/src/string/cmyk.ts)
│   │   │   │       │   │   ├── [hex.ts](./packages/modules/lodash/extensions/typescript/src/string/hex.ts)
│   │   │   │       │   │   ├── [hsl.ts](./packages/modules/lodash/extensions/typescript/src/string/hsl.ts)
│   │   │   │       │   │   ├── [index.ts](./packages/modules/lodash/extensions/typescript/src/string/index.ts)
│   │   │   │       │   │   ├── [oklch.ts](./packages/modules/lodash/extensions/typescript/src/string/oklch.ts)
│   │   │   │       │   │   └── [rgb.ts](./packages/modules/lodash/extensions/typescript/src/string/rgb.ts)
│   │   │   │       │   ├── util/
│   │   │   │       │   │   ├── __tests__/
│   │   │   │       │   │   │   └── [try-catch.test.ts](./packages/modules/lodash/extensions/typescript/src/util/__tests__/try-catch.test.ts)
│   │   │   │       │   │   ├── [index.ts](./packages/modules/lodash/extensions/typescript/src/util/index.ts)
│   │   │   │       │   │   └── [try-catch.ts](./packages/modules/lodash/extensions/typescript/src/util/try-catch.ts)
│   │   │   │       │   └── [index.ts](./packages/modules/lodash/extensions/typescript/src/index.ts)
│   │   │   │       ├── tests/
│   │   │   │       │   └── [fake-indexeddb.d.ts](./packages/modules/lodash/extensions/typescript/tests/fake-indexeddb.d.ts)
│   │   │   │       ├── [eslint.config.mts](./packages/modules/lodash/extensions/typescript/eslint.config.mts)
│   │   │   │       ├── [jest.config.ts](./packages/modules/lodash/extensions/typescript/jest.config.ts)
│   │   │   │       ├── [jest.setup.ts](./packages/modules/lodash/extensions/typescript/jest.setup.ts)
│   │   │   │       ├── [LICENSE](./packages/modules/lodash/extensions/typescript/LICENSE)
│   │   │   │       ├── [package.json](./packages/modules/lodash/extensions/typescript/package.json)
│   │   │   │       ├── [README.md](./packages/modules/lodash/extensions/typescript/README.md)
│   │   │   │       ├── [tsconfig.build.json](./packages/modules/lodash/extensions/typescript/tsconfig.build.json)
│   │   │   │       └── [tsconfig.json](./packages/modules/lodash/extensions/typescript/tsconfig.json)
│   │   │   │   └── [README.md](./packages/modules/lodash/extensions/README.md)
│   │   └── [README.md](./packages/modules/README.md)
│   └── [README.md](./packages/README.md)
├── scripts/
│   ├── renovate/
│   │   ├── lib/
│   │   │   ├── [cargo-index.sh](./scripts/renovate/lib/cargo-index.sh)
│   │   │   ├── [cargo-manifest.sh](./scripts/renovate/lib/cargo-manifest.sh)
│   │   │   ├── [cargo-msrv.sh](./scripts/renovate/lib/cargo-msrv.sh)
│   │   │   └── [shell.sh](./scripts/renovate/lib/shell.sh)
│   │   ├── [renovate-docker.sh](./scripts/renovate/renovate-docker.sh)
│   │   ├── [renovate-github-actions.sh](./scripts/renovate/renovate-github-actions.sh)
│   │   ├── [renovate-go.sh](./scripts/renovate/renovate-go.sh)
│   │   ├── [renovate-kotlin.sh](./scripts/renovate/renovate-kotlin.sh)
│   │   ├── [renovate-node.sh](./scripts/renovate/renovate-node.sh)
│   │   ├── [renovate-python.sh](./scripts/renovate/renovate-python.sh)
│   │   ├── [renovate-rust.sh](./scripts/renovate/renovate-rust.sh)
│   │   ├── [renovate-swift.sh](./scripts/renovate/renovate-swift.sh)
│   │   └── [renovate.sh](./scripts/renovate/renovate.sh)
│   └── [build-docs.sh](./scripts/build-docs.sh)
├── [AGENTS.md](./AGENTS.md)
├── [commitlint.config.mjs](./commitlint.config.mjs)
├── [CONTRIBUTING.md](./CONTRIBUTING.md)
├── [LICENSE](./LICENSE)
├── [Makefile](./Makefile)
├── [package.json](./package.json)
├── [pnpm-lock.yaml](./pnpm-lock.yaml)
├── [pnpm-workspace.yaml](./pnpm-workspace.yaml)
├── [README.md](./README.md)
├── [renovate.json](./renovate.json)
├── [TODO.md](./TODO.md)
├── [TREE.md](./TREE.md)
└── [turbo.json](./turbo.json)
```

284 directories, 1123 files
