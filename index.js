// 1. 原生ajax
// const xhr = new XMLHttpRequest()

// GET请求
// open 开启发送请求的功能 get资源获取 请求地址
/* xhr.open('GET','js/data.txt?gender=female&birth=2002')
// 请求参数 url拼接参数(纯文本数据) url
// send 发送请求
xhr.send()
// onreadystatechange 接收响应数据
xhr.onreadystatechange = function (){
    // 请求完成 且成功 状态码200表示ok
    if (xhr.readyState === XMLHttpRequest.DONE && xhr.status === 200){
        console.log(JSON.parse(xhr.responseText)); 
    }
} */

// POST请求 报错
/* xhr.open('POST','js/data.txt')
// 设置请求头 参数：请求参数格式
xhr.setRequestHeader('Content-Type','application/x-www-form-urlencoded')
// send 发送请求 请求参数(多种类型)
xhr.send('gender=female&birth=2002')
xhr.onreadystatechange = function (){
    if (xhr.readyState === XMLHttpRequest.DONE && xhr.status === 200){
        console.log(JSON.parse(xhr.responseText));
    }
} */


// 2. axios  
(async () => {
    // const res = await axios.get('js/data.txt')
    /* const res1 = await axios.get('js/data.txt', {
        params: {
            name: 'yxq',
            age: 18
        }
    }) */
    // console.log(res1.data);
    // 基地址
   /*  const ins = axios.create({
        baseURL: 'js'
    })
    // 请求拦截器
    ins.interceptors.request.use(config => {
        // console.log("发送请求");
        return config  
    })
    // 响应拦截器
    ins.interceptors.response.use(res => {
        // console.log("接收响应");
        return res  
    })
    const res1 = await ins.get('/data.txt', {
        params: {
            name: 'yxq',
            age: 18
        }
    })  */
    // console.log(res1.data);

    // post方式只能以对象的形式传递参数
    /* const res2 = await axios.post('js/data.txt', {
        name: 'yxq',
        age: 18
    })
    console.log(res2.data); */
})()


// Fetch API
// 默认 get
/* fetch('js/data.txt')
    .then(res => {
        if (res.ok) {
            return res.json()
        }
    })
    .then(data => {
        console.log(data);   
    }) */
// post
fetch('js/data.txt',{
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        name: 'yxq',
        age: 18
    })
})
    .then(res => {
        if (res.ok) {
            return res.json()
        }
    })
    .then(data => {
        console.log(data);    
    })