import React,{useEffect} from "react"
import { useDispatch } from 'utils/libs/sre-utils-dva';
import { useHistory } from 'dva';
import i18n from '../../../i18n';
import { CHAOS_DEFAULT_BREADCRUMB_ITEM as chaosDefaultBreadCrumb } from 'config/constants/Chaos/chaos';
// import AIHelperContent from "./AIhelperConent_Fusion";
import AIHelperContent from "./components"
import { getActiveNamespace } from 'utils/libs/sre-utils';



export default () =>{
   const dispatch = useDispatch();
  const history = useHistory();
  const namespace = getActiveNamespace();
  console.log('namespace', namespace)

  useEffect(() => {
    const probeManagement = i18n.t('Drill Helper');
    dispatch.pageHeader.setTitle(probeManagement);
    dispatch.pageHeader.setBreadCrumbItems(chaosDefaultBreadCrumb.concat([ // 修改面包屑
      {
        key: 'AI_helper',
        value: probeManagement,
        path: '/chaos/ai',
      },
    ]));
  }, []);
  return <AIHelperContent />
}