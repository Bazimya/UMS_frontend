// Generated from application/views/akagari/index.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { numberGabo: v_numberGabo, numberGore: v_numberGore } = $d;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><meta charSet="utf-8" />{"\n    \n    \n\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n\t"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n \n\t"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<style type="text/css" dangerouslySetInnerHTML={{ __html: `
  
  .social-feed-separated .social-avatar {
    float: left;
    padding: 0;
    
  }
  .social-feed-separated .social-avatar img {
    width: 52px;
    height: 52px;
    border: 1px solid #e7eaec;
  }
  .social-feed-separated .social-feed-box .social-avatar {
    padding: 15px 15px 0 15px;
    float: none;
  }
  .social-feed-box {
    /*padding: 15px;*/
    border: 1px solid #e7eaec;
    background: #fff;
    margin-bottom: 15px;
  }
  .article .social-feed-box {
    margin-bottom: 0;
    border-bottom: none;
  }
  .article .social-feed-box:last-child {
    margin-bottom: 0;
    border-bottom: 1px solid #e7eaec;
  }
  .article .social-feed-box p {
    font-size: 13px;
    line-height: 18px;
  }
  .social-action {
    margin: 15px;
  }
  .social-avatar {
    padding: 15px 15px 0 15px;
   
  }
  .social-comment .social-comment {
    margin-left: 45px;
  }
  .social-avatar img {
    height: 40px;
    border-radius:50px;
    width: 40px;
    margin-right: 10px;
  }
  .social-avatar .media-body a {
    font-size: 14px;
    display: block;
    
  }
  .social-body {
    padding: 15px;
  }
  .social-body img {
    margin-bottom: 10px;
    border-radius:5px;
    width:100%;
    border: 20px solid #F0F0F0;
    text-align:center;
    
  }
  .social-footer {
    border-top: 1px solid #e7eaec;
    padding: 10px 15px;
    background: #f9f9f9;
  }
  .social-footer .social-comment img {
    width: 32px;
    margin-right: 10px;
  }
  .social-comment:first-child {
    margin-top: 0;
  }
  .social-comment {
    margin-top: 15px;
  }
  .social-comment textarea {
    font-size: 12px;
  }
  
  
  .form-control, .single-line {
      background-color: #FFFFFF;
      background-image: none;
      border: 1px solid #e5e6e7;
      border-radius: 1px;
      color: inherit;
      display: block;
      padding: 6px 12px;
      transition: border-color 0.15s ease-in-out 0s, box-shadow 0.15s ease-in-out 0s;
      width: 100%;
      font-size: 14px;
  }
  
  
  .ibox {
    clear: both;
    margin-bottom: 25px;
    margin-top: 0;
    padding: 0;
  }
  .ibox.collapsed .ibox-content {
    display: none;
  }
  .ibox.collapsed .fa.fa-chevron-up:before {
    content: "\\f078";
  }
  .ibox.collapsed .fa.fa-chevron-down:before {
    content: "\\f077";
  }
  .ibox:after,
  .ibox:before {
    display: table;
  }
  .ibox-title {
    -moz-border-bottom-colors: none;
    -moz-border-left-colors: none;
    -moz-border-right-colors: none;
    -moz-border-top-colors: none;
    background-color: #ffffff;
    border-color: #e7eaec;
    border-image: none;
    border-style: solid solid none;
    border-width: 3px 0 0;
    color: inherit;
    margin-bottom: 0;
    padding: 14px 15px 7px;
    min-height: 48px;
  }
  .ibox-content {
    background-color: #ffffff;
    color: inherit;
    padding: 15px 20px 20px 20px;
    border-color: #e7eaec;
    border-image: none;
    border-style: solid solid none;
    border-width: 1px 0;
  }
  .ibox-footer {
    color: inherit;
    border-top: 1px solid #e7eaec;
    font-size: 90%;
    background: #ffffff;
    padding: 10px 15px;
  }
  
  
  .panel {
      box-shadow: 0 2px 0 rgba(0,0,0,0.075);
      border-radius: 0;
      border: 0;
      margin-bottom: 15px;
  }
  
  .panel .panel-footer, .panel>:last-child {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
  }
  
  .panel .panel-heading, .panel>:first-child {
      border-top-left-radius: 0;
      border-top-right-radius: 0;
  }
  
  .panel-body {
      padding: 25px 20px;
  }
  
  ` }} />{"\n\n"}<div id="content" className="main-content">{"\n            "}<div className="layout-px-spacing">{"\n                "}<div className="row layout-top-spacing">{"\n                "}<div className="container">{"\n\n                "}<div className="col-xl-9 col-lg-12 col-md-12 col-sm-12 col-12 layout-spacing">{"\n                        "}<div className="widget widget-one">{"\n                            "}<div className="widget-heading">{"\n                                "}<h6 className="">Ibarura</h6>{"\n\n                                "}<div className="task-action">{"\n                                    "}<div className="dropdown">{"\n                                        "}<a className="dropdown-toggle" href="#" role="button" id="pendingTask" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">{"\n                                            "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-more-horizontal"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>{"\n                                        "}</a>{"\n\n                                        "}<div className="dropdown-menu dropdown-menu-right" aria-labelledby="pendingTask" style={{"willChange": "transform"}}>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">View</a>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">Download</a>{"\n                                        "}</div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                                \n                            "}</div>{"\n                            "}<div className="w-chart">{"\n\n                                "}<div className="w-chart-section total-visits-content">{"\n                                    "}<div className="w-detail">{"\n                                        "}<p className="w-title">Abana biga</p>{"\n                                        "}<p className="w-stats">423,964</p>{"\n                                    "}</div>{"\n                                    "}<div className="w-chart-render-one">{"\n                                    "}<div id="hybrid_followers3"></div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                                "}<div className="w-chart-section total-visits-content">{"\n                                    "}<div className="w-detail">{"\n                                        "}<p className="w-title">Abana batiga</p>{"\n                                        "}<p className="w-stats">423,964</p>{"\n                                    "}</div>{"\n                                    "}<div className="w-chart-render-one">{"\n                                    "}<div id="hybrid_followers1"></div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                                \n                                \n                               \n                                \n                                \n                            "}</div>{"\n                            "}<div className="w-chart">{"\n                            "}<div className="w-chart-section paid-visits-content">{"\n                                    "}<div className="w-detail">{"\n                                        "}<p className="w-title">Abakozi</p>{"\n                                        "}<p className="w-stats">7,929</p>{"\n                                    "}</div>{"\n                                    "}<div className="w-chart-render-one">{"\n                                        "}<div id="paid-visits"></div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                                "}<div className="w-chart-section paid-visits-content">{"\n                                    "}<div className="w-detail">{"\n                                        "}<p className="w-title">Abashomeri</p>{"\n                                        "}<p className="w-stats">7,929</p>{"\n                                    "}</div>{"\n                                    "}<div className="w-chart-render-one">{"\n                                    "}<div id="hybrid_followers"></div>{"\n                                    "}</div>{"\n                                "}</div>{"\n"}</div>{"\n                            \n                        "}</div>{"\n                    "}</div>{"\n                    \n                    \n                    \n"}<div className="col-md-9" style={{"paddingRight": "30px"}}>{"\n    "}<div className="social-feed-box">{"\n\n"}</div>{"\n"}</div>{"\n"}</div>{"\n\n                    "}<div className="test" style={{"overflow": "scroll", "height": "600px"}}>{"\n                        "}<div className="widget widget-activity-five" style={{"overflow": "scroll"}}>{"\n   "}<h5 style={{"paddingTop": "20px"}}>{" ABATURAGE\n                           "}<center>{"\n                            "}<div className="widget-content">{"\n                                "}<div id="chart-2" className=""></div>{"\n                            "}</div>{"\n"}</center>{"\n"}<hr />{"\n                       \n\n                    "}</h5></div>{"\n\n"}<div className="mt-container mx-auto" style={{"height": "470px", "overflow": "auto"}}>{"\n    "}<div className="timeline-line">{"\n                                          \n    "}</div>{"                                    \n"}</div>{"\n\n"}<div className="w-shadow-bottom"></div>{"\n"}</div>{"\n                        "}</div>{"\n                    "}</div>{"\n \n\n                    "}<PhpScript src={`${s(BASE)}assets/plugins/apex/apexcharts.min.js`} />{"\n    "}<PhpScript code={`
        try {
  
  /*
      ==============================
      |    @Options Charts Script   |
      ==============================
  */
  
  /*
      =============================
          Daily Sales | Options
      =============================
  */
      var d_2options1 = {
        chart: {
              height: 160,
              type: 'bar',
              stacked: true,
              stackType: '100%',
              toolbar: {
                show: false,
              }
          },
          dataLabels: {
              enabled: false,
          },
          stroke: {
              show: true,
              width: 1,
          },
          colors: ['#e2a03f', '#e0e6ed'],
          responsive: [{
              breakpoint: 480,
              options: {
                  legend: {
                      position: 'bottom',
                      offsetX: -10,
                      offsetY: 0
                  }
              }
          }],
          series: [{
              name: 'Sales',
              data: [44, 55, 41, 67, 22, 43, 21]
          },{
              name: 'Last Week',
              data: [13, 23, 20, 8, 13, 27, 33]
          }],
          xaxis: {
              labels: {
                  show: false,
              },
              categories: ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'],
          },
          yaxis: {
              show: false
          },
          fill: {
              opacity: 1
          },
          plotOptions: {
              bar: {
                  horizontal: false,
                  columnWidth: '25%',
                  
              }
          },
          legend: {
              show: false,
          },
          grid: {
              show: false,
              xaxis: {
                  lines: {
                      show: false
                  }
              },
              padding: {
                top: 10,
                right: 0,
                bottom: -40,
                left: 0
              }, 
          },
      }
  
  /*
      =============================
          Total Orders | Options
      =============================
  */ 
  var d_2options2 = {
    chart: {
      id: 'sparkline1',
      group: 'sparklines',
      type: 'area',
      height: 290,
      sparkline: {
        enabled: true
      },
    },
    stroke: {
        curve: 'smooth',
        width: 2
    },
    fill: {
      opacity: 1,
    },
    series: [{
      name: 'Sales',
      data: [28, 40, 36, 52, 38, 60, 38, 52, 36, 40]
    }],
    labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    yaxis: {
      min: 0
    },
    grid: {
      padding: {
        top: 125,
        right: 0,
        bottom: 0,
        left: 0
      }, 
    },
    tooltip: {
      x: {
        show: false,
      },
      theme: 'dark'
    },
    colors: ['#1abc9c']
  }
  
  
  /*
      =================================
          Revenue Monthly | Options
      =================================
  */
  var options1 = {
    chart: {
      fontFamily: 'Nunito, sans-serif',
      height: 365,
      type: 'area',
      zoom: {
          enabled: false
      },
      dropShadow: {
        enabled: true,
        opacity: 0.2,
        blur: 10,
        left: -7,
        top: 22
      },
      toolbar: {
        show: false
      },
      events: {
        mounted: function(ctx, config) {
          const highest1 = ctx.getHighestValueInSeries(0);
          const highest2 = ctx.getHighestValueInSeries(1);
  
          ctx.addPointAnnotation({
            x: new Date(ctx.w.globals.seriesX[0][ctx.w.globals.series[0].indexOf(highest1)]).getTime(),
            y: highest1,
            label: {
              style: {
                cssClass: 'd-none'
              }
            },
            customSVG: {
                SVG: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="#1b55e2" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="feather feather-circle"><circle cx="12" cy="12" r="10"></circle></svg>',
                cssClass: undefined,
                offsetX: -8,
                offsetY: 5
            }
          })
  
          ctx.addPointAnnotation({
            x: new Date(ctx.w.globals.seriesX[1][ctx.w.globals.series[1].indexOf(highest2)]).getTime(),
            y: highest2,
            label: {
              style: {
                cssClass: 'd-none'
              }
            },
            customSVG: {
                SVG: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="#e7515a" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="feather feather-circle"><circle cx="12" cy="12" r="10"></circle></svg>',
                cssClass: undefined,
                offsetX: -8,
                offsetY: 5
            }
          })
        },
      }
    },
    colors: ['#1b55e2', '#e7515a'],
    dataLabels: {
        enabled: false
    },
    markers: {
      discrete: [{
      seriesIndex: 0,
      dataPointIndex: 7,
      fillColor: '#000',
      strokeColor: '#000',
      size: 5
    }, {
      seriesIndex: 2,
      dataPointIndex: 11,
      fillColor: '#000',
      strokeColor: '#000',
      size: 4
    }]
    },
    subtitle: {
      text: '$10,840',
      align: 'left',
      margin: 0,
      offsetX: 95,
      offsetY: 0,
      floating: false,
      style: {
        fontSize: '18px',
        color:  '#4361ee'
      }
    },
    title: {
      text: 'Total Profit',
      align: 'left',
      margin: 0,
      offsetX: -10,
      offsetY: 0,
      floating: false,
      style: {
        fontSize: '18px',
        color:  '#0e1726'
      },
    },
    stroke: {
        show: true,
        curve: 'smooth',
        width: 2,
        lineCap: 'square'
    },
    series: [{
        name: 'Income',
        data: [16800, 16800, 15500, 17800, 15500, 17000, 19000, 16000, 15000, 17000, 14000, 17000]
    }, {
        name: 'Expenses',
        data: [16500, 17500, 16200, 17300, 16000, 19500, 16000, 17000, 16000, 19000, 18000, 19000]
    }],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      crosshairs: {
        show: true
      },
      labels: {
        offsetX: 0,
        offsetY: 5,
        style: {
            fontSize: '12px',
            fontFamily: 'Nunito, sans-serif',
            cssClass: 'apexcharts-xaxis-title',
        },
      }
    },
    yaxis: {
      labels: {
        formatter: function(value, index) {
          return (value / 1000) + 'K'
        },
        offsetX: -22,
        offsetY: 0,
        style: {
            fontSize: '12px',
            fontFamily: 'Nunito, sans-serif',
            cssClass: 'apexcharts-yaxis-title',
        },
      }
    },
    grid: {
      borderColor: '#e0e6ed',
      strokeDashArray: 5,
      xaxis: {
          lines: {
              show: true
          }
      },   
      yaxis: {
          lines: {
              show: false,
          }
      },
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: -10
      }, 
    }, 
    legend: {
      position: 'top',
      horizontalAlign: 'right',
      offsetY: -50,
      fontSize: '16px',
      fontFamily: 'Nunito, sans-serif',
      markers: {
        width: 10,
        height: 10,
        strokeWidth: 0,
        strokeColor: '#fff',
        fillColors: undefined,
        radius: 12,
        onClick: undefined,
        offsetX: 0,
        offsetY: 0
      },    
      itemMargin: {
        horizontal: 0,
        vertical: 20
      }
    },
    tooltip: {
      theme: 'dark',
      marker: {
        show: true,
      },
      x: {
        show: false,
      }
    },
    fill: {
        type:"gradient",
        gradient: {
            type: "vertical",
            shadeIntensity: 1,
            inverseColors: !1,
            opacityFrom: .28,
            opacityTo: .05,
            stops: [45, 100]
        }
    },
    responsive: [{
      breakpoint: 575,
      options: {
        legend: {
            offsetY: -30,
        },
      },
    }]
  }
  
  /*
      ==================================
          Sales By Category | Options
      ==================================
  */
  
  var options = {
        chart: {
            type: 'donut',
            width: 380
        },
        colors: ['#0000ff', '#e2a03f', '#00ff00', '#006400'],
        dataLabels: {
          enabled: false
        },
        legend: {
            position: 'bottom',
            horizontalAlign: 'center',
            fontSize: '14px',
            markers: {
              width: 10,
              height: 10,
            },
            itemMargin: {
              horizontal: 0,
              vertical: 8
            }
        },
        plotOptions: {
          pie: {
            donut: {
              size: '65%',
              background: 'transparent',
              labels: {
                show: true,
                name: {
                  show: true,
                  fontSize: '18px',
                  fontFamily: 'Nunito, sans-serif',
                  color: undefined,
                  offsetY: -10
                },
                value: {
                  show: true,
                  fontSize: '26px',
                  fontFamily: 'Nunito, sans-serif',
                  color: '20',
                  offsetY: 16,
                  formatter: function (val) {
                    return val
                  }
                },
                total: {
                  show: true,
                  showAlways: true,
                  label: 'Total',
                  color: '#888ea8',
                  formatter: function (w) {
                    return w.globals.seriesTotals.reduce( function(a, b) {
                      return a + b
                    }, 0)
                  }
                }
              }
            }
          }
        },
        stroke: {
          show: true,
          width: 15,
        },
        series: [${s(v_numberGabo)}, ${s(v_numberGore)}, 3, 1],
        labels: ['ABAGABO', 'ABAGORE', 'URUBYIRUKO','ABANA'],
        responsive: [{
            breakpoint: 1599,
            options: {
                chart: {
                    width: '350px',
                    height: '400px'
                },
                legend: {
                    position: 'bottom'
                }
            },
    
            breakpoint: 1439,
            options: {
                chart: {
                    width: '250px',
                    height: '390px'
                },
                legend: {
                    position: 'bottom'
                },
                plotOptions: {
                  pie: {
                    donut: {
                      size: '65%',
                    }
                  }
                }
            },
        }]
  }
  
  /*
      ==============================
      |    @Render Charts Script    |
      ==============================
  */
  
  
  /*
      ============================
          Daily Sales | Render
      ============================
  */
  var d_2C_1 = new ApexCharts(document.querySelector("#daily-sales"), d_2options1);
  d_2C_1.render();
  
  /*
      ============================
          Total Orders | Render
      ============================
  */
  var d_2C_2 = new ApexCharts(document.querySelector("#total-orders"), d_2options2);
  d_2C_2.render();
  
  /*
      ================================
          Revenue Monthly | Render
      ================================
  */
  var chart1 = new ApexCharts(
      document.querySelector("#revenueMonthly"),
      options1
  );
  
  chart1.render();
  
  /*
      =================================
          Sales By Category | Render
      =================================
  */
  var chart = new ApexCharts(
      document.querySelector("#chart-2"),
      options
  );
  
  chart.render();
  
  /*
      =============================================
          Perfect Scrollbar | Recent Activities
      =============================================
  */
  $('.mt-container').each(function(){ const ps = new PerfectScrollbar($(this)[0]); });
  
  const topSellingProduct = new PerfectScrollbar('.widget-table-three .table-scroll table', {
    wheelSpeed:.5,
    swipeEasing:!0,
    minScrollbarLength:40,
    maxScrollbarLength:100,
    suppressScrollY: true
  
  });
  
  } catch(e) {
      console.log(e);
  }
      `} />{children}</div></Fragment>);
  return <>{__o}</>;
}
