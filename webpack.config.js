const path = require('path'); 
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin'); 
const CopyPlugin = require('copy-webpack-plugin');
const Dotenv = require('dotenv-webpack'); 
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = { 
  entry: '/src/index.js', 
  output: {
    path: path.resolve(__dirname, 'dist'), 
    filename: 'main.js', 
  }, 
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json']
  },
  module: {
    rules: [
    {
    test: /\.m?js$/, 
    exclude: /node-modules/, 
    use: { 
      loader: "babel-loader"
    }
      },
      {
        test: /\.css|.styl$/i, 
        use: [MiniCssExtractPlugin.loader, 'css-loader',
        'stylus-loader'
        ], 
      }, 
      {
      test: /\.(png|svg|jpg|jpeg|gif)$/i,
      type: 'asset/resource',
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
      }
    
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      inject: true, 
      template: './public/index.html', 
      filename: './index.html'
    }), 
    new MiniCssExtractPlugin(),
    new CopyPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, "src", "assets/images"), 
          to: "assets/images"
        }
      ]
    }), 
    new Dotenv(),
    new CleanWebpackPlugin(),
  ],
  devServer: {
    contentBase: path.join(__dirname, 'dist'), 
    compress: true, 
    historyApiFallback: true, 
    port: 3006, 
  }, 
}