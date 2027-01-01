# Awesome Techstack [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

![resources](https://img.shields.io/badge/resources-299-2dd4bf) ![categories](https://img.shields.io/badge/categories-7-7c6cf0) [![Contributors](https://img.shields.io/github/contributors/hieudoanm/awesome-techstack)](https://github.com/hieudoanm/awesome-techstack/graphs/contributors) [![Stars](https://img.shields.io/github/stars/hieudoanm/awesome-techstack?style=flat)](https://github.com/hieudoanm/awesome-techstack)

![Awesome Techstack — a structured technology stack directory](assets/branding/svg/og.svg)

A structured, machine-readable directory of the technology stack landscape.

Discover frameworks, languages, runtimes, databases, application platforms and developer tools — with stable identifiers, taxonomy, coherent stack collections and reusable open-data exports.


## Contents

- [Overview](#overview)
- [At a glance](#at-a-glance)
- [Explore categories](#explore-categories)
- [Resource directory](#resource-directory)
- [CLI](#cli)
- [Data Science](#data-science)
- [Desktop](#desktop)
- [Game](#game)
- [Infrastructure](#infrastructure)
- [Mobile](#mobile)
- [Web](#web)
- [Inclusion criteria](#inclusion-criteria)
- [About](#about)

## Overview

Awesome Techstack is a curated, community-maintained directory of technology stack resources: frameworks, languages, runtimes, databases, cloud and application platforms, backend services, developer tools, game engines, CLI tools and data-science environments. It is built for developers comparing technologies, assembling coherent project stacks and studying how large technology companies build production systems.

The catalogue is maintained as structured data — one row per resource in `packages/data/resources.csv` — and rendered both here and on the searchable website. Entries carry technology-role and application-platform tags where available. [Collections](https://hieudoanm.github.io/awesome-techstack/collections) are grouped into series: **Company Stacks** (128 publicly documented representative stacks from popular technology companies, with source links) and **Reference Stacks** (coherent technology combinations derived from the original VibeSlotCode dataset). The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

|                   |                  |                 |                |
| ----------------- | ---------------- | --------------- | -------------- |
| **299** resources | **7** categories | **8** platforms | **165** stacks |

## Explore categories

| Category       | Resources |
| -------------- | --------: |
| CLI            |        42 |
| Data Science   |        40 |
| Desktop        |        40 |
| Game           |        42 |
| Infrastructure |        42 |
| Mobile         |        39 |
| Web            |        54 |

## Resource directory

The full catalogue below is generated from `packages/data/resources.csv`. Parenthesised values are labelled decision metadata for access cost, license, application platform and technology role when available. The [website](https://hieudoanm.github.io/awesome-techstack) adds full-text search across those fields, and filtering by category, type and metadata.

## CLI

### Language

- [Go](https://go.dev) - Programming language for CLI development. · (platform:cli/data-science · role:language/runtime).
- [Rust](https://www.rust-lang.org) - Programming language for CLI development. · (platform:cli/data-science · role:language/runtime).
- [TypeScript](https://www.typescriptlang.org) - Programming language for CLI development. · (platform:cli/data-science · role:language).
- [Python](https://www.python.org) - Programming language for CLI development. · (platform:cli/data-science · role:language/runtime).
- [Ruby](https://www.ruby-lang.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Kotlin](https://kotlinlang.org) - Programming language for CLI development. · (platform:cli · role:language).
- [C](https://en.cppreference.com) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Haskell](https://www.haskell.org) - Programming language for CLI development. · (platform:cli · role:language).
- [Java](https://www.java.com) - Programming language for CLI development. · (platform:cli/data-science · role:language).
- [Nim](https://nim-lang.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Lua](https://www.lua.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Perl](https://www.perl.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Clojure](https://clojure.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [C++](https://isocpp.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Crystal](https://crystal-lang.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Erlang](https://www.erlang.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).
- [Elixir](https://elixir-lang.org) - Programming language for CLI development. · (platform:cli · role:language/runtime).

### Parser

- [Cobra](https://cobra.dev) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [Clap](https://docs.rs/clap) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [Commander](https://github.com/tj/commander.js) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [Click](https://click.palletsprojects.com) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [optparse](https://ruby-doc.org/stdlib-3.0.0/libdoc/optparse/rdoc/OptionParser.html) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [Clikt](https://ajalt.github.io/clikt) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [getopt](https://www.gnu.org/software/libc/manual/html_node/Getopt.html) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [optparse-applicative](https://github.com/ublubu/optparse-applicative) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [picocli](https://picocli.info) - Command-line argument parser for CLI development. · (platform:cli · role:parser).
- [cligen](https://github.com/c-blake/cligen) - Command-line argument parser for CLI development. · (platform:cli · role:parser).

### Runtime

- [Node.js](https://nodejs.org) - Runtime for CLI development. · (platform:cli · role:runtime).
- [JVM](https://openjdk.org) - Runtime for CLI development. · (platform:cli · role:runtime).
- [GHC](https://www.haskell.org/ghc) - Runtime for CLI development. · (platform:cli · role:runtime).

### TUI

- [Bubble Tea](https://github.com/charmbracelet/bubbletea) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Ratatui](https://github.com/ratatui-org/ratatui) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Ink](https://github.com/vadimdemedes/ink) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Textual](https://github.com/Textualize/textual) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [TTY](https://github.com/piotrmurach/tty) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Mordant](https://github.com/ajalt/mordant) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [ncurses](https://invisible-island.net/ncurses) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Brick](https://github.com/jtdaugherty/brick) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Lanterna](https://github.com/mabe02/lanterna) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [illwill](https://github.com/johnnovak/illwill) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Lipgloss](https://github.com/charmbracelet/lipgloss) - Terminal UI library for CLI development. · (platform:cli · role:tui).
- [Rich](https://github.com/Textualize/rich) - Terminal formatting library for CLI development. · (platform:cli · role:tui).

## Data Science

### Language

- [R](https://www.r-project.org) - Programming language for data science development. · (platform:data-science · role:language).
- [Julia](https://julialang.org) - Programming language for data science development. · (platform:data-science · role:language).
- [Scala](https://scala-lang.org) - Programming language for data science development. · (platform:data-science · role:language).
- [SQL](https://www.w3schools.com/sql) - Programming language for data science development. · (platform:data-science · role:language).
- [MATLAB](https://www.mathworks.com) - Programming language for data science development. · (platform:data-science · role:language).

### Framework

- [PyTorch](https://pytorch.org) - Framework for data science development. · (platform:data-science · role:framework).
- [TensorFlow](https://www.tensorflow.org) - Framework for data science development. · (platform:data-science · role:framework).
- [JAX](https://jax.readthedocs.io) - Framework for data science development. · (platform:data-science · role:framework).
- [XGBoost](https://xgboost.readthedocs.io) - Framework for data science development. · (platform:data-science · role:framework).
- [LangChain](https://www.langchain.com) - Framework for data science development. · (platform:data-science · role:framework).
- [Hugging Face](https://huggingface.co) - Framework for data science development. · (platform:data-science · role:framework).
- [scikit-learn](https://scikit-learn.org) - Framework for data science development. · (platform:data-science · role:framework).
- [Keras](https://keras.io) - Framework for data science development. · (platform:data-science · role:framework).
- [LightGBM](https://lightgbm.readthedocs.io) - Framework for data science development. · (platform:data-science · role:framework).
- [CatBoost](https://catboost.ai) - Framework for data science development. · (platform:data-science · role:framework).
- [pandas](https://pandas.pydata.org) - Data analysis library for data science development. · (platform:data-science · role:framework).
- [NumPy](https://numpy.org) - Numerical computing library for data science development. · (platform:data-science · role:framework).
- [Hugging Face Transformers](https://huggingface.co/docs/transformers) - Model library for data science development. · (platform:data-science · role:framework).
- [tidyverse](https://www.tidyverse.org) - Data science library collection for data science development. · (platform:data-science · role:framework).
- [Shiny](https://shiny.posit.co) - Web application framework for data science development. · (platform:data-science · role:framework).

### Visualization

- [Matplotlib](https://matplotlib.org) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Seaborn](https://seaborn.pydata.org) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Plotly](https://plotly.com) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Bokeh](https://bokeh.org) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Vega-Lite](https://vega.github.io/vega-lite) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [D3.js](https://d3js.org) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Grafana](https://grafana.com) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Tableau](https://www.tableau.com) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Altair](https://altair-viz.github.io) - Data visualization tool for data science development. · (platform:data-science · role:viz).
- [Looker](https://cloud.google.com/looker) - Data visualization tool for data science development. · (platform:data-science · role:viz).

### Notebook

- [Jupyter](https://jupyter.org) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [RStudio](https://posit.co) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [JupyterLab](https://jupyterlab.readthedocs.io) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [Colab](https://colab.research.google.com) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [Observable](https://observablehq.com) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [Deepnote](https://deepnote.com) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [Kaggle](https://www.kaggle.com) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [VS Code](https://code.visualstudio.com) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [Quarto](https://quarto.org) - Notebook environment for data science development. · (platform:data-science · role:notebook).
- [Hex](https://hex.tech) - Notebook environment for data science development. · (platform:data-science · role:notebook).

## Desktop

### Framework

- [Electron](https://www.electronjs.org) - Framework for desktop development. · (platform:desktop · role:framework).
- [Tauri](https://v2.tauri.app) - Framework for desktop development. · (platform:desktop · role:framework).
- [Qt](https://www.qt.io) - Framework for desktop development. · (platform:desktop · role:framework).
- [.NET MAUI](https://learn.microsoft.com/dotnet/maui) - Framework for desktop development. · (platform:desktop · role:framework).
- [Flutter Desktop](https://docs.flutter.dev/platform-integration/desktop) - Framework for desktop development. · (platform:desktop · role:framework).
- [Compose Multiplatform](https://www.jetbrains.com/lp/compose-multiplatform) - Framework for desktop development. · (platform:desktop · role:framework).
- [JavaFX](https://openjfx.io) - Framework for desktop development. · (platform:desktop · role:framework).
- [SwiftUI macOS](https://developer.apple.com/documentation/swiftui) - Framework for desktop development. · (platform:desktop · role:framework).
- [Uno Platform](https://platform.uno) - Framework for desktop development. · (platform:desktop · role:framework).
- [Avalonia](https://www.avaloniaui.net) - Framework for desktop development. · (platform:desktop · role:framework).

### UI Toolkit

- [CEF](https://bitbucket.org/chromiumembedded/cef) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [WebView](https://developer.android.com/reference/android/webkit/WebView) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [Qt Widgets](https://doc.qt.io/qt-6/widgets-tutorial.html) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [WinUI](https://learn.microsoft.com/windows/apps/winui) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [GTK](https://www.gtk.org) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [Sciter](https://sciter.com) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [FLTK](https://www.fltk.org) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [Dear ImGui](https://github.com/ocornut/imgui) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [Nuklear](https://github.com/Immediate-Mode-UI/Nuklear) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).
- [wxWidgets](https://www.wxwidgets.org) - UI toolkit for desktop development. · (platform:desktop · role:ui-toolkit).

### Packaging

- [Electron Builder](https://www.electron.build) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [Tauri Bundler](https://v2.tauri.app/reference/bundler/) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [WiX](https://wixtoolset.org) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [NSIS](https://nsis.sourceforge.io) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [Inno Setup](https://jrsoftware.org/isinfo.php) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [DMG Canvas](https://www.dmgcanvas.com) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [Flatpak](https://flatpak.org) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [AppImage](https://appimage.org) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [Snap](https://snapcraft.io) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).
- [Homebrew](https://brew.sh) - Application packaging tool for desktop development. · (platform:desktop · role:packaging).

### Distribution

- [GitHub Releases](https://github.com/features/releases) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [Mac App Store](https://developer.apple.com/macos/distribution/) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [Microsoft Store](https://apps.microsoft.com) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [Chocolatey](https://chocolatey.org) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [Steam](https://store.steampowered.com) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [itch.io](https://itch.io) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [Flathub](https://flathub.org) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [Snap Store](https://snapcraft.io/store) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [Scoop](https://scoop.sh) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).
- [winget](https://learn.microsoft.com/windows/package-manager/winget) - Application distribution platform for desktop development. · (platform:desktop · role:distribution).

## Game

### Engine

- [Unity](https://unity.com) - Game engine for game development. · (platform:game · role:engine).
- [Unreal Engine](https://www.unrealengine.com) - Game engine for game development. · (platform:game · role:engine).
- [Godot](https://godotengine.org) - Game engine for game development. · (platform:game · role:engine).
- [GameMaker](https://gamemaker.io) - Game engine for game development. · (platform:game · role:engine).
- [Phaser](https://phaser.io) - Game engine for game development. · (platform:game · role:engine).
- [PixiJS](https://pixijs.com) - Game engine for game development. · (platform:game · role:engine).
- [Construct](https://www.construct.net) - Game engine for game development. · (platform:game · role:engine).
- [Cocos Creator](https://www.cocos.com) - Game engine for game development. · (platform:game · role:engine).
- [Defold](https://defold.com) - Game engine for game development. · (platform:game · role:engine).
- [Bevy](https://bevyengine.org) - Game engine for game development. · (platform:game · role:engine).

### Rendering

- [DirectX](https://learn.microsoft.com/windows/win32/directx) - Rendering technology for game development. · (platform:game · role:rendering).
- [Vulkan](https://www.vulkan.org) - Rendering technology for game development. · (platform:game · role:rendering).
- [OpenGL](https://www.opengl.org) - Rendering technology for game development. · (platform:game · role:rendering).
- [WebGL](https://get.webgl.org) - Rendering technology for game development. · (platform:game · role:rendering).
- [Metal](https://developer.apple.com/metal) - Rendering technology for game development. · (platform:game · role:rendering).
- [Three.js](https://threejs.org) - Rendering technology for game development. · (platform:game · role:rendering).
- [Babylon.js](https://www.babylonjs.com) - Rendering technology for game development. · (platform:game · role:rendering).
- [WebGPU](https://www.w3.org/TR/webgpu) - Rendering technology for game development. · (platform:game · role:rendering).
- [PlayCanvas](https://playcanvas.com) - Rendering technology for game development. · (platform:game · role:rendering).
- [Wgpu](https://wgpu.rs) - Rendering technology for game development. · (platform:game · role:rendering).

### Physics

- [PhysX](https://developer.nvidia.com/physx-sdk) - Physics engine for game development. · (platform:game · role:physics).
- [Havok](https://www.havok.com) - Physics engine for game development. · (platform:game · role:physics).
- [Rapier](https://rapier.rs) - Physics engine for game development. · (platform:game · role:physics).
- [Box2D](https://box2d.org) - Physics engine for game development. · (platform:game · role:physics).
- [Bullet](https://pybullet.org) - Physics engine for game development. · (platform:game · role:physics).
- [Matter.js](https://brm.io/matter-js) - Physics engine for game development. · (platform:game · role:physics).
- [Ammo.js](https://github.com/kripken/ammo.js) - Physics engine for game development. · (platform:game · role:physics).
- [Chipmunk](https://chipmunk-physics.net) - Physics engine for game development. · (platform:game · role:physics).
- [Cannon.js](https://cannonjs.org) - Physics engine for game development. · (platform:game · role:physics).
- [Jolt](https://joltphysics.org) - Physics engine for game development. · (platform:game · role:physics).

### Tooling

- [Blender](https://www.blender.org) - Game-development tool for game development. · (platform:game · role:tooling).
- [Aseprite](https://www.aseprite.org) - Game-development tool for game development. · (platform:game · role:tooling).
- [Tiled](https://www.mapeditor.org) - Game-development tool for game development. · (platform:game · role:tooling).
- [LDtk](https://ldtk.io) - Game-development tool for game development. · (platform:game · role:tooling).
- [Spine](https://esotericsoftware.com) - Game-development tool for game development. · (platform:game · role:tooling).
- [TexturePacker](https://www.codeandweb.com/texturepacker) - Game-development tool for game development. · (platform:game · role:tooling).
- [Audacity](https://www.audacityteam.org) - Game-development tool for game development. · (platform:game · role:tooling).
- [GIMP](https://www.gimp.org) - Game-development tool for game development. · (platform:game · role:tooling).
- [Krita](https://krita.org) - Game-development tool for game development. · (platform:game · role:tooling).
- [Material Maker](https://www.materialmaker.org) - Game-development tool for game development. · (platform:game · role:tooling).

### Language

- [C#](https://dotnet.microsoft.com/languages/csharp) - Programming language for game development. · (platform:game · role:language).
- [GDScript](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/) - Programming language for game development. · (platform:game · role:language).

## Infrastructure

### Cloud

- [Amazon Web Services](https://aws.amazon.com) - Cloud computing platform for application infrastructure. · (platform:cloud · role:cloud).
- [Google Cloud](https://cloud.google.com) - Cloud computing platform for application infrastructure. · (platform:cloud · role:cloud).
- [Microsoft Azure](https://azure.microsoft.com) - Cloud computing platform for application infrastructure. · (platform:cloud · role:cloud).

### Compute

- [CUDA](https://developer.nvidia.com/cuda-zone) - Parallel computing platform for application infrastructure. · (platform:cloud · role:compute).
- [AWS Lambda](https://aws.amazon.com/lambda) - Serverless compute service for application infrastructure. · (platform:cloud · role:compute).

### Container

- [Docker](https://www.docker.com) - Container platform for application infrastructure. · (platform:cloud · role:infrastructure).

### Orchestration

- [Kubernetes](https://kubernetes.io) - Container orchestration platform for application infrastructure. · (platform:cloud · role:infrastructure).
- [Nomad](https://www.nomadproject.io) - Workload orchestrator for application infrastructure. · (platform:cloud · role:infrastructure).

### Infrastructure as Code

- [Terraform](https://www.terraform.io) - Infrastructure-as-code tool for application infrastructure. · (platform:cloud · role:infrastructure).

### Networking

- [NGINX](https://nginx.org) - Web server and reverse proxy for application infrastructure. · (platform:web · role:networking).
- [Envoy](https://www.envoyproxy.io) - Edge and service proxy for application infrastructure. · (platform:cloud · role:networking).
- [Kong](https://konghq.com) - API gateway for application infrastructure. · (platform:cloud · role:networking).

### Messaging

- [Apache Kafka](https://kafka.apache.org) - Distributed event-streaming platform for application infrastructure. · (platform:cloud · role:messaging).
- [Amazon SQS](https://aws.amazon.com/sqs) - Managed message queue service for application infrastructure. · (platform:cloud · role:messaging).
- [RabbitMQ](https://www.rabbitmq.com) - Message broker for application infrastructure. · (platform:cloud · role:messaging).
- [Amazon Kinesis](https://aws.amazon.com/kinesis) - Managed data streaming service for application infrastructure. · (platform:cloud · role:messaging).
- [NSQ](https://nsq.io) - Distributed messaging platform for application infrastructure. · (platform:cloud · role:messaging).

### Database

- [Apache Cassandra](https://cassandra.apache.org) - Distributed NoSQL database for application infrastructure. · (platform:cloud · role:database).
- [RocksDB](https://rocksdb.org) - Embeddable key-value storage engine for application infrastructure. · (platform:cloud · role:database).
- [Vitess](https://vitess.io) - Database clustering system for horizontal MySQL scaling. · (platform:cloud · role:database).
- [ScyllaDB](https://www.scylladb.com) - Cassandra-compatible distributed database for application infrastructure. · (platform:cloud · role:database).
- [Amazon DynamoDB](https://aws.amazon.com/dynamodb) - Managed key-value and document database for application infrastructure. · (platform:cloud · role:database).
- [Amazon Aurora](https://aws.amazon.com/rds/aurora) - Managed relational database service for application infrastructure. · (platform:cloud · role:database).
- [Datomic](https://www.datomic.com) - Immutable transactional database for application infrastructure. · (platform:cloud · role:database).

### Search

- [Elasticsearch](https://www.elastic.co/elasticsearch) - Distributed search and analytics engine for application infrastructure. · (platform:cloud · role:search).

### Cache

- [Memcached](https://memcached.org) - Distributed memory caching system for application infrastructure. · (platform:cloud · role:cache).

### Observability

- [Prometheus](https://prometheus.io) - Monitoring and alerting system for application infrastructure. · (platform:cloud · role:observability).
- [Logstash](https://www.elastic.co/logstash) - Log pipeline for application infrastructure. · (platform:cloud · role:observability).
- [Kibana](https://www.elastic.co/kibana) - Observability visualization for application infrastructure. · (platform:cloud · role:observability).

### Data Warehouse

- [Amazon Redshift](https://aws.amazon.com/redshift) - Managed cloud data warehouse for analytics infrastructure. · (platform:cloud · role:data-warehouse).
- [Snowflake](https://www.snowflake.com) - Cloud data warehouse for analytics infrastructure. · (platform:cloud · role:data-warehouse).
- [BigQuery](https://cloud.google.com/bigquery) - Serverless cloud data warehouse for analytics infrastructure. · (platform:cloud · role:data-warehouse).

### Data Processing

- [Apache Spark](https://spark.apache.org) - Distributed data-processing engine for analytics infrastructure. · (platform:cloud · role:data-processing).
- [Apache Hadoop](https://hadoop.apache.org) - Distributed data storage and processing platform for analytics infrastructure. · (platform:cloud · role:data-processing).
- [Apache Beam](https://beam.apache.org) - Unified batch and stream data-processing model for analytics infrastructure. · (platform:cloud · role:data-processing).
- [Airbyte](https://airbyte.com) - Data integration platform for application infrastructure. · (platform:cloud · role:data-processing).
- [dbt](https://www.getdbt.com) - Data transformation framework for application infrastructure. · (platform:cloud · role:data-processing).

### Stream Processing

- [Apache Samza](https://samza.apache.org) - Distributed stream-processing framework for analytics infrastructure. · (platform:cloud · role:data-processing).
- [Apache Flink](https://flink.apache.org) - Stream processing framework for application infrastructure. · (platform:cloud · role:data-processing).

### Build

- [Bazel](https://bazel.build) - Build and test system for software development infrastructure. · (role:tooling).

### Operating System

- [Linux](https://www.kernel.org) - Operating system kernel for application infrastructure. · (platform:server · role:infrastructure).

### Web Server

- [Apache HTTP Server](https://httpd.apache.org) - Web server for application infrastructure. · (platform:server · role:infrastructure).

## Mobile

### Framework

- [React Native](https://reactnative.dev) - Framework for mobile development. · (platform:mobile · role:framework).
- [Flutter](https://flutter.dev) - Framework for mobile development. · (platform:mobile · role:framework).
- [Kotlin Multiplatform](https://www.jetbrains.com/kotlin-multiplatform) - Framework for mobile development. · (platform:mobile · role:framework).
- [Expo](https://expo.dev) - Framework for mobile development. · (platform:mobile · role:framework).
- [Ionic](https://ionicframework.com) - Framework for mobile development. · (platform:mobile · role:framework).
- [Capacitor](https://capacitorjs.com) - Framework for mobile development. · (platform:mobile · role:framework).
- [SwiftUI](https://developer.apple.com/xcode/swiftui) - Framework for mobile development. · (platform:mobile · role:framework).
- [Jetpack Compose](https://developer.android.com/compose) - Framework for mobile development. · (platform:mobile · role:framework).
- [NativeScript](https://nativescript.org) - Framework for mobile development. · (platform:mobile · role:framework).
- [Xamarin](https://dotnet.microsoft.com/apps/xamarin) - Framework for mobile development. · (platform:mobile · role:framework).

### Styling

- [NativeWind](https://www.nativewind.dev) - Styling library for mobile development. · (platform:mobile · role:styling).
- [Tamagui](https://tamagui.dev) - Styling library for mobile development. · (platform:mobile · role:styling).
- [Styled Components](https://styled-components.com) - Styling library for mobile development. · (platform:mobile · role:styling).
- [Emotion](https://emotion.sh) - Styling library for mobile development. · (platform:mobile · role:styling).
- [Restyle](https://github.com/Shopify/restyle) - Styling library for mobile development. · (platform:mobile · role:styling).
- [Gluestack](https://gluestack.io) - Styling library for mobile development. · (platform:mobile · role:styling).
- [StyleX](https://stylexjs.com) - Styling library for mobile development. · (platform:mobile · role:styling).

### Store

- [App Store](https://www.apple.com/app-store) - Application store for mobile development. · (platform:mobile · role:store).
- [Google Play](https://play.google.com) - Application store for mobile development. · (platform:mobile · role:store).
- [Amazon Appstore](https://www.amazon.com/appstore) - Application store for mobile development. · (platform:mobile · role:store).
- [Huawei AppGallery](https://appgallery.huawei.com) - Application store for mobile development. · (platform:mobile · role:store).
- [F-Droid](https://f-droid.org) - Application store for mobile development. · (platform:mobile · role:store).
- [Samsung Galaxy Store](https://galaxystore.samsung.com) - Application store for mobile development. · (platform:mobile · role:store).
- [APKPure](https://apkpure.com) - Application store for mobile development. · (platform:mobile · role:store).
- [Aptoide](https://www.aptoide.com) - Application store for mobile development. · (platform:mobile · role:store).
- [Tizen Store](https://developer.tizen.org) - Application store for mobile development. · (platform:mobile · role:store).
- [GetJar](https://www.getjar.com) - Application store for mobile development. · (platform:mobile · role:store).

### Backend

- [Firebase](https://firebase.google.com) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [AWS Amplify](https://aws.amazon.com/amplify) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [Appwrite](https://appwrite.io) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [Parse](https://parseplatform.org) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [PocketBase](https://pocketbase.io) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [Nhost](https://nhost.io) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [Kinvey](https://www.kinvey.com) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [Backendless](https://backendless.com) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [Realm](https://realm.io) - Backend platform for mobile development. · (platform:mobile · role:backend).
- [CloudKit](https://developer.apple.com/icloud/cloudkit/) - Backend platform for mobile development. · (platform:mobile · role:backend).

### Language

- [Swift](https://www.swift.org) - Programming language for mobile development. · (platform:mobile · role:language).
- [Dart](https://dart.dev) - Programming language for mobile development. · (platform:mobile · role:language).

## Web

### Framework

- [React](https://react.dev) - Framework for web development. · (platform:web · role:framework).
- [Next.js](https://nextjs.org) - Framework for web development. · (platform:web · role:framework).
- [Vue](https://vuejs.org) - Framework for web development. · (platform:web · role:framework).
- [Angular](https://angular.dev) - Framework for web development. · (platform:web · role:framework).
- [Svelte](https://svelte.dev) - Framework for web development. · (platform:web · role:framework).
- [Solid](https://solidjs.com) - Framework for web development. · (platform:web · role:framework).
- [Lit](https://lit.dev) - Framework for web development. · (platform:web · role:framework).
- [Qwik](https://qwik.dev) - Framework for web development. · (platform:web · role:framework).
- [Alpine](https://alpinejs.dev) - Framework for web development. · (platform:web · role:framework).
- [Preact](https://preactjs.com) - Framework for web development. · (platform:web · role:framework).
- [Ember](https://emberjs.com) - Framework for web development. · (platform:web · role:framework).
- [Livewire](https://livewire.laravel.com) - Full-stack framework for web development. · (platform:web · role:framework).
- [Inertia](https://inertiajs.com) - Framework for web development. · (platform:web · role:framework).
- [Hotwire](https://hotwired.dev) - Framework for web development. · (platform:web · role:framework).
- [htmx](https://htmx.org) - Hypermedia framework for web development. · (platform:web · role:framework).

### Styling

- [Tailwind CSS](https://tailwindcss.com) - Styling library for web development. · (platform:web/mobile · role:styling).
- [DaisyUI](https://daisyui.com) - Styling library for web development. · (platform:web · role:styling).
- [Material UI](https://mui.com) - Styling library for web development. · (platform:web · role:styling).
- [Shadcn/ui](https://ui.shadcn.com) - Styling library for web development. · (platform:web/mobile · role:styling).
- [UnoCSS](https://unocss.dev) - Styling library for web development. · (platform:web/mobile · role:styling).
- [Mantine](https://mantine.dev) - Styling library for web development. · (platform:web · role:styling).
- [Radix UI](https://www.radix-ui.com) - Styling library for web development. · (platform:web · role:styling).
- [Headless UI](https://headlessui.com) - Styling library for web development. · (platform:web · role:styling).
- [Chakra UI](https://www.chakra-ui.com) - Styling library for web development. · (platform:web · role:styling).
- [Ant Design](https://ant.design) - Styling library for web development. · (platform:web · role:styling).

### Backend

- [Express.js](https://expressjs.com) - Backend platform for web development. · (platform:web · role:backend).
- [Django](https://www.djangoproject.com) - Backend platform for web development. · (platform:web · role:backend).
- [Spring Boot](https://spring.io/projects/spring-boot) - Backend platform for web development. · (platform:web · role:backend).
- [Hono](https://hono.dev) - Backend platform for web development. · (platform:web · role:backend).
- [FastAPI](https://fastapi.tiangolo.com) - Backend platform for web development. · (platform:web · role:backend).
- [Nest.js](https://nestjs.com) - Backend platform for web development. · (platform:web · role:backend).
- [Axum](https://github.com/tokio-rs/axum) - Backend platform for web development. · (platform:web · role:backend).
- [Rails](https://rubyonrails.org) - Backend platform for web development. · (platform:web · role:backend).
- [Gin](https://gin-gonic.com) - Backend platform for web development. · (platform:web · role:backend).
- [Ktor](https://ktor.io) - Backend platform for web development. · (platform:web · role:backend).
- [Laravel](https://laravel.com) - Backend platform for web development. · (platform:web · role:backend).

### Database

- [PostgreSQL](https://www.postgresql.org) - Database for web development. · (platform:web · role:database).
- [SQLite](https://www.sqlite.org) - Database for web development. · (platform:web · role:database).
- [MySQL](https://www.mysql.com) - Database for web development. · (platform:web · role:database).
- [Turso](https://turso.tech) - Database for web development. · (platform:web · role:database).
- [MongoDB](https://www.mongodb.com) - Database for web development. · (platform:web · role:database).
- [Prisma](https://www.prisma.io) - Database for web development. · (platform:web · role:database).
- [Redis](https://redis.io) - Database for web development. · (platform:web · role:database).
- [Neon](https://neon.tech) - Database for web development. · (platform:web · role:database).
- [PlanetScale](https://planetscale.com) - Database for web development. · (platform:web · role:database).
- [Supabase](https://supabase.com) - Database for web development. · (platform:web/mobile · role:database/backend).

### Language

- [PHP](https://www.php.net) - Programming language for web development. · (platform:web · role:language).
- [Hack](https://hacklang.org) - Programming language for web development. · (platform:web · role:language).

### Runtime

- [HHVM](https://hhvm.com) - Runtime for web development. · (platform:web · role:runtime).

### API

- [GraphQL](https://graphql.org) - API query language for web development. · (platform:web · role:api).
- [gRPC](https://grpc.io) - RPC framework for web development. · (platform:web · role:api).
- [Protocol Buffers](https://protobuf.dev) - Interface definition and serialization format for web development. · (platform:web · role:api).
- [Apache Thrift](https://thrift.apache.org) - RPC framework for web development. · (platform:web · role:api).
- [tRPC](https://trpc.io) - End-to-end typesafe API layer for web development. · (platform:web · role:api).

---

## Contributing

Help grow the technology stack directory. Contributions of useful frameworks, languages, runtimes, databases, cloud platforms, developer tools and publicly documented company-stack corrections are welcome — use the resource-specific issue forms to submit a resource, correct metadata or report a stale entry, or add it directly in a pull request.

- Entries live in `packages/data/resources.csv` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in `packages/data/collections.json`.
- The README is generated by `packages/data/scripts/to-readme.ts` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to software development technology stacks.
- Has a clear, publicly accessible primary source (website, repository, paper or DOI).
- Is useful for software development, learning, prototyping or production applications.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the `url` column for duplicates).

## About

Awesome Techstack exists to make the technology landscape navigable and computable: a single, structured, openly licensed map of the tools and platforms developers use to build software. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community; entries are added and reviewed through resource-specific issue intake and pull requests.

Data sources: `packages/data/resources.csv` (resources), `packages/data/collections.json` (collections). Exports are generated into the landing site, this README and `resources.db` — all reproducible via the scripts in `packages/data/scripts/`.
