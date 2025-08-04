"use client";

import { useRef } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import './App.css';

export default function TinymceEditor() {
  const editorRef = useRef<Editor['editor'] | null>(null);
  const log = () => {
    if (editorRef.current) {
      console.log(editorRef.current.getContent());
    }
  };
  return (
    <>
      <Editor
        tinymceScriptSrc='/tinymce/tinymce.min.js'
        licenseKey='gpl'
        onInit={(_evt, editor) => editorRef.current = editor}
        initialValue='<p>This is the initial content of the editor.</p>'
        init={{
          height: 500,
          menubar: 'file edit view insert format tools table help',
          plugins: [
            'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
            'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
            'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
          ],
          toolbar:
            'undo redo | blocks | bold italic underline strikethrough | ' +
            'forecolor backcolor | link image media table | alignleft aligncenter ' +
            'alignright alignjustify | bullist numlist outdent indent | ' +
            'removeformat | code | fullscreen | preview | help',
          font_family_formats:
            'Arial=arial,helvetica,sans-serif; ' +
            'Helvetica=helvetica,arial,sans-serif; ' +
            'Calibri=Calibri,sans-serif; ' +
            'Cambria=Cambria,serif; ' +
            'Consolas=Consolas,monospace; ' +
            'Tahoma=Tahoma,sans-serif; ' +
            'Verdana=Verdana,sans-serif; ' +
            'Microsoft YaHei="Microsoft YaHei",sans-serif; ' +
            'PingFang SC="PingFang SC",sans-serif; ' +
            'Hiragino Sans GB="Hiragino Sans GB",sans-serif; ' +
            'WenQuanYi Micro Hei="WenQuanYi Micro Hei",sans-serif; ' +
            'SimSun=SimSun; ' +
            'FangSong=FangSong; ' +
            'STHeiti=STHeiti; ' +
            'SimHei=SimHei; ' +
            'KaiTi=KaiTi; ' +
            'LiSu=LiSu; ' +
            'Times New Roman=times new roman,times; ' +
            'Courier New=courier new,courier; ' +
            'Georgia=georgia,palatino;',          
          content_style:
            'body { font-family:Helvetica,Arial,sans-serif,"Microsoft YaHei","PingFang SC","Hiragino Sans GB","WenQuanYi Micro Hei","SimSun","STHeiti","SimHei"; font-size:14px }',
          promotion: false
        }}
      />
      <button onClick={log}>Log editor content</button>
    </>
  );
}
