const gulp = require('gulp');
const terser = require('gulp-terser');
const cleanCSS = require('gulp-clean-css');
const browserSync = require('browser-sync').create();

// Path configuration
const paths = {
    html: {
        src: './*.html',
        dest: './dist/'
    },
    styles: {
        src: './*.css',
        dest: './dist/'
    },
    scripts: {
        src: ['./*.js', '!./gulpfile.js'],
        dest: './dist/'
    }
};

// Copy HTML to dist
function html() {
    return gulp.src(paths.html.src)
        .pipe(gulp.dest(paths.html.dest))
        .pipe(browserSync.stream());
}

// Minify and copy CSS
function styles() {
    return gulp.src(paths.styles.src)
        .pipe(cleanCSS({ compatibility: 'ie8' }))
        .pipe(gulp.dest(paths.styles.dest))
        .pipe(browserSync.stream());
}

// Minify and copy JS
function scripts() {
    return gulp.src(paths.scripts.src)
        .pipe(terser())
        .pipe(gulp.dest(paths.scripts.dest))
        .pipe(browserSync.stream());
}

// Watch changes and serve via BrowserSync
function watch() {
    browserSync.init({
        server: {
            baseDir: './dist' // Serve from the dist directory
        },
        port: 3000
    });

    gulp.watch(paths.html.src, html);
    gulp.watch(paths.styles.src, styles);
    gulp.watch(paths.scripts.src, scripts);
}

// Build task
const build = gulp.series(gulp.parallel(html, styles, scripts));

// Default dev task
const dev = gulp.series(build, watch);

// Expose tasks
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.build = build;
exports.default = dev;
