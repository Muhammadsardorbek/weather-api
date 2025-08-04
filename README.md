npm install typescript --save-dev

npx tsc --init

 npm install --save-dev typescript
  ts-loader
  webpack
  webpack-cli
  webpack-dev-server
  html-webpack-plugin



const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
	entry: "./src/index.ts", // Kirish fayl
	output: {
		filename: "bundle.js",
		path: path.resolve(__dirname, "dist"),
		clean: true,
	},
	resolve: {
		extensions: [".ts", ".js"],
	},
	module: {
		rules: [
			{
				test: /\.ts$/,
				use: "ts-loader",
				exclude: /node_modules/,
			},
			{
				test: /\.(png|jpe?g|gif|svg)$/i,
				type: "asset/resource",
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: "./public/index.html",
		}),
	],


	devServer: {
		static: {
			directory: path.join(__dirname, "public"), // 💡 public papkani serverga ulaydi
		},
		port: 3000, // http://localhost:3000
		open: true, // brauzerni avtomatik ochadi
	},

	mode: "development",
};


1. 🔧 ts-loader – TypeScript fayllarni JavaScript'ga aylantiradi
🟢 Nima qiladi?
ts-loader – bu Webpack’ga .ts (TypeScript) fayllarni o‘qish va ularni .js (JavaScript) fayllarga kompilyatsiya qilishga yordam beradi.

🎯 Misol:
Agar sizda src/index.ts bo‘lsa, u Webpack orqali bundle.js ichiga JavaScript holatida qo‘shiladi.

✅ Kerak, chunki:
TypeScript fayllarni Webpack o‘zi to‘g‘ridan-to‘g‘ri tushunmaydi — ts-loader orqali tushunadi.

2. 🛠️ webpack – Barcha fayllarni bir joyga yig‘ib, bundle qiladi
🟢 Nima qiladi?
webpack — bu JavaScript, TypeScript, CSS, rasm, HTML kabi fayllarni analiz qilib, ularni bitta yoki bir nechta .js faylga yig‘uvchi vosita (bundler).

🎯 Misol:
Sizda index.ts, style.css, hw.png, component.ts bo‘lsa — webpack ularni dist/bundle.js va index.html ichiga jamlaydi.

Brauzerga kerakli fayllar 1 ta yoki kamroq so‘rov bilan yuboriladi — bu saytni tezroq ochadi.

3. 🧰 webpack-cli – Webpack’ni terminal orqali boshqarish uchun

webpackning CLI (command-line interface) qismi. U sizga terminalda quyidagilarni ishlatishga imkon beradi:


npx webpack --mode production
npx webpack serve

Terminaldan webpack buyrug‘ini yozish uchun bu modul bo‘lmasa, siz faqat API orqali ishlay olasiz — bu esa noqulay.

4. 🌐 webpack-dev-server – Jonli server, brauzerni avtomatik yangilaydi

Bu localhost:3000 kabi dev server ochadi va fayl o‘zgarsa — brauzerni avtomatik yangilaydi (hot reload).

Siz .ts faylni o‘zgartirsangiz — brauzer avtomatik yangilanadi.

✅ Kerak, chunki:
Har safar o‘zgarishni ko‘rish uchun faylni qayta build qilish yoki brauzerni qo‘lda yangilash shart bo‘lmaydi.

5. 🧱 html-webpack-plugin – HTML faylni avtomatik generatsiya/ulash
Bu plugin sizga index.html faylga avtomatik ravishda bundle.js faylni <script> tagi bilan ulab beradi.
