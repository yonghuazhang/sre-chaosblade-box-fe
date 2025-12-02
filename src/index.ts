import './i18n';
import './index.css';
import '@alicloud/console-components/dist/wind.css';
import 'config/styles/index.css';
import createLoading from 'dva-loading';
import dva from 'dva';
import models from './models';
import router from './router';
import createHistory from 'history/createBrowserHistory'; 

const app = dva({
  history: createHistory({ basename: '/chaos' }),
  namespacePrefixWarning: false,
  onError(e: Error) {
    console.error(e.stack);
  },
} as any);

app.use(createLoading());

models.forEach(model => {
  app.model(model);
});

app.router(router);
app.start('#app');
